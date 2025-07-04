import { FORMAT_DATE } from '@/services/helper';
import { ArrowLeftOutlined } from '@ant-design/icons';
import {
  Avatar,
  Col,
  Divider,
  Drawer,
  List,
  Row,
  Descriptions,
  type DescriptionsProps,
  Upload,
  Image,
  type GetProp,
  type UploadProps,
  type UploadFile,
} from 'antd';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

interface IProps {
  openViewDetail: boolean;
  setOpenViewDetail: (v: boolean) => void;
  viewDataDetail: ICourseModal | null;
  setViewDataDetail: (v: ICourseModal | null) => void;
}

type FileType = Parameters<GetProp<UploadProps, 'beforeUpload'>>[0];

const getBase64 = (file: FileType): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });

const ViewDetailCourse = (props: IProps) => {
  const { openViewDetail, setOpenViewDetail, setViewDataDetail, viewDataDetail } = props;
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState('');
  const urlAvatar = `${import.meta.env.VITE_BACKEND_URL}/images/courses/${viewDataDetail?.thumbnail}`;
  const items: DescriptionsProps['items'] = [
    {
      label: 'UserName',
      children: viewDataDetail?.name,
    },
    {
      label: 'ID',
      span: 'filled',
      children: viewDataDetail?._id,
    },
    {
      label: 'AgeGroup',
      children: viewDataDetail?.ageGroup,
    },
    {
      label: 'Số sinh viên tối đa',
      span: 'filled',
      children: viewDataDetail?.maxStudent,
    },
    {
      label: 'Description',
      span: 'filled',
      children: viewDataDetail?.description,
    },
    {
      label: 'Tổng số buổi học',
      children: viewDataDetail?.totalSessions,
    },
    {
      label: 'Tình trạng khóa học',
      span: 'filled',
      children: viewDataDetail?.isOpen ? 'Active' : 'Closed',
    },
    {
      label: 'Học phí một buổi học',
      children: viewDataDetail?.pricePerSession,
    },
    {
      label: 'Giáo viên giảng dạy',
      span: 'filled',
      children: viewDataDetail?.teacher?.name,
    },
    {
      label: 'Created At',
      children: dayjs(viewDataDetail?.startDate).format(FORMAT_DATE),
    },
    {
      label: 'Ended At',
      span: 'filled',
      children: dayjs(viewDataDetail?.endDate).format(FORMAT_DATE),
    },
  ];

  useEffect(() => {
    if (viewDataDetail) {
      let imgThumnail: any = {};
      if (viewDataDetail.thumbnail) {
        imgThumnail = {
          uid: uuidv4(),
          name: viewDataDetail.thumbnail,
          status: 'done',
          url: `${import.meta.env.VITE_BACKEND_URL}/images/courses/${viewDataDetail.thumbnail}`,
        };
      }
      setFileList([imgThumnail]);
    }
  }, [viewDataDetail]);

  const onClose = () => {
    setOpenViewDetail(false);
    setViewDataDetail(null);
  };

  const handlePreview = async (file: UploadFile) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj as FileType);
    }

    setPreviewImage(file.url || (file.preview as string));
    setPreviewOpen(true);
  };

  const handleChange: UploadProps['onChange'] = ({ fileList: newFileList }) =>
    setFileList(newFileList);

  return (
    <>
      <Drawer
        width={640}
        placement="right"
        closable={false}
        onClose={onClose}
        open={openViewDetail}
      >
        <ArrowLeftOutlined
          onClick={() => {
            onClose();
          }}
          style={{ marginBottom: 8, padding: '8px 12px 8px 0' }}
        />
        <Descriptions bordered title="Course Info" items={items} />
        <Divider />
        <span style={{ fontWeight: 500, fontSize: 16 }}>Ảnh Khóa học</span>
        <Divider />
        <Upload
          action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
          listType="picture-card"
          fileList={fileList}
          onPreview={handlePreview}
          onChange={handleChange}
          showUploadList={{
            showRemoveIcon: false,
          }}
        ></Upload>
        {previewImage && (
          <Image
            wrapperStyle={{ display: 'none' }}
            preview={{
              visible: previewOpen,
              onVisibleChange: visible => setPreviewOpen(visible),
              afterOpenChange: visible => !visible && setPreviewImage(''),
            }}
            src={previewImage}
          />
        )}
      </Drawer>
    </>
  );
};

export default ViewDetailCourse;
