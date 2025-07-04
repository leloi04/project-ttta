import { createCourse, getListTeacherAPI, updateFileAPI } from '@/services/api';
import {
  App,
  Col,
  DatePicker,
  Divider,
  Form,
  Modal,
  Row,
  Upload,
  type FormProps,
  type GetProp,
  type SelectProps,
  type UploadFile,
  type UploadProps,
} from 'antd';
import {
  ProForm,
  ProFormText,
  ProFormDigit,
  ProFormSwitch,
  ProFormSelect,
  ProFormTextArea,
  ProFormDateRangePicker,
} from '@ant-design/pro-components';
import { useEffect, useState } from 'react';
import ImgCrop from 'antd-img-crop';
import type { UploadRequestOption as RcCustomRequestOptions } from 'rc-upload/es/interface';
import { MAX_UPLOAD_IMAGE_SIZE } from '@/services/helper';
import MDEditor from '@uiw/react-md-editor';

interface IProps {
  openModal: boolean;
  setOpenModal: (v: boolean) => void;
  refreshTable: () => void;
}

type FileType = Parameters<GetProp<UploadProps, 'beforeUpload'>>[0];

type FieldType = {
  name: string;
  ageGroup: number;
  description: string;
  maxStudent: number;
  teacher: {
    _id: string;
    name: string;
  };
  pricePerSession: number;
  openMode: string;
  isOpen: boolean;
  thumbnail: string;
  time: string[];
  totalSessions: number;
  detail: {
    information: string;
    program: string;
  };
};

const CreateCourse = (props: IProps) => {
  const { openModal, refreshTable, setOpenModal } = props;
  const [isSubmit, setIsSubmit] = useState<boolean>(false);
  const [isActive, setIsActive] = useState<boolean>(true);
  const [isOpenMode, setIsOpenMode] = useState<boolean>(true);
  const [listTeacher, setListTeacher] = useState<string[]>([]);
  const [fileListThumbnail, setFileListThumbnail] = useState<UploadFile[]>([]);
  const [thumbnailImage, setThumbnailImage] = useState<string>('');
  const [timeLine, setTimeLine] = useState<string[]>([]);
  const { message } = App.useApp();
  const [valueProgram, setValueProgram] = useState<string>('1. ');
  const [valueInfo, setValueInfo] = useState<string>('');
  const [form] = Form.useForm();

  const handleCancel = () => {
    setOpenModal(false);
    form.resetFields();
    setFileListThumbnail([]);
  };
  const options: SelectProps['options'] = listTeacher as any;

  useEffect(() => {
    const fetchListTeacher = async () => {
      const res = await getListTeacherAPI();
      if (res.data && res.data.result) {
        const listTeacher = res.data.result.map(teacher => {
          return {
            label: teacher.name,
            value: teacher._id,
          };
        });
        setListTeacher(listTeacher as any);
      }
    };
    fetchListTeacher();
  }, []);

  const onChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileListThumbnail(newFileList);
  };

  const onPreview = async (file: UploadFile) => {
    let src = file.url as string;
    if (!src) {
      src = await new Promise(resolve => {
        const reader = new FileReader();
        reader.readAsDataURL(file.originFileObj as FileType);
        reader.onload = () => resolve(reader.result as string);
      });
    }
    const image = new Image();
    image.src = src;
    const imgWindow = window.open(src);
    imgWindow?.document.write(image.outerHTML);
  };

  const normFile = (e: any) => {
    if (Array.isArray(e)) {
      return e;
    }

    return e && e.fileList;
  };

  const beforeUpload = (file: UploadFile) => {
    const isPNG = file.type === 'image/png' || file.type === 'image/jpeg';
    if (!isPNG) {
      message.error(`${file.name} is not a png/jpg file`);
    }
    const isLt2M = file.size! / 1024 / 1024 < MAX_UPLOAD_IMAGE_SIZE;
    if (!isLt2M) {
      message.error(`Image must smaller than ${MAX_UPLOAD_IMAGE_SIZE}MB`);
    }
    return (isPNG && isLt2M) || Upload.LIST_IGNORE;
  };

  const handleUploadFile = async (options: RcCustomRequestOptions) => {
    const { onSuccess } = options;
    const file = options.file as UploadFile;
    const res = await updateFileAPI(file, 'courses');

    if (res && res.data) {
      const uploadedFile: any = {
        uid: file.uid,
        name: (res as any).data?.fileName,
        status: 'done',
        url: `${import.meta.env.VITE_BACKEND_URL}/images/courses/${(res as any).data?.fileName}`,
      };
      setFileListThumbnail([uploadedFile]);
      setThumbnailImage((res as any).data?.fileName);

      if (onSuccess) {
        onSuccess('ok');
      }
    } else {
      message.error((res as any).message);
    }
  };

  const onFinish: FormProps<FieldType>['onFinish'] = async values => {
    const { name, ageGroup, description, maxStudent, teacher, pricePerSession, totalSessions } =
      values;
    const detail = {
      information: valueInfo,
      program: valueProgram,
    };
    const isOpen = isActive;
    const openMode = isOpenMode ? 'AUTO' : 'MANUAL';
    const startDate = new Date(timeLine[0]);
    const endDate = new Date(timeLine[1]);
    setIsSubmit(true);
    const thumbnail = thumbnailImage ?? '';
    console.log({
      name,
      ageGroup,
      description,
      maxStudent,
      teacher,
      pricePerSession,
      isOpen,
      startDate,
      endDate,
      thumbnail,
      totalSessions,
      detail,
      openMode,
    });
    // const res = await createCourse(
    //   name,
    //   ageGroup,
    //   description,
    //   maxStudent,
    //   teacher as any,
    //   pricePerSession,
    //   openMode,
    //   isOpen,
    //   startDate,
    //   endDate,
    //   thumbnail,
    //   totalSessions,
    //   detail
    // );
    // if (res.data) {
    //   message.success('Thêm mới course thành công!');
    //   form.resetFields();
    //   setOpenModal(false);
    //   setFileListThumbnail([]);
    //   refreshTable();
    // } else {
    //   message.error((res as any).message);
    // }
    setIsSubmit(false);
  };

  return (
    <Modal
      open={openModal}
      onOk={() => form?.submit?.()}
      onCancel={handleCancel}
      confirmLoading={isSubmit}
      width={1000}
    >
      <div className="heading">
        <h2 className="text text-large">Thêm mới khóa học</h2>
        <Divider />
      </div>

      <ProForm<FieldType> form={form} submitter={false} onFinish={onFinish} layout="vertical">
        <Row>
          <Col span={12}>
            <ProFormText
              name="name"
              label="CourseName"
              placeholder="Enter course name"
              rules={[{ required: true, message: 'Please input your courseName!' }]}
            />
          </Col>

          <Col offset={1}>
            <ProFormSwitch
              name="openMode"
              label="Open Mode"
              fieldProps={{
                checkedChildren: 'AUTO',
                unCheckedChildren: 'MANUAL',
                defaultChecked: true,
                checked: isOpenMode,
                onChange: checked => setIsOpenMode(checked),
                style: { backgroundColor: isOpenMode ? '#52C93C' : '#52C93C' },
              }}
            />
            {isOpenMode ? (
              ''
            ) : (
              <ProFormSwitch
                name="isOpen"
                label="Status"
                fieldProps={{
                  checkedChildren: 'Active',
                  unCheckedChildren: 'Closed',
                  defaultChecked: true,
                  checked: isActive,
                  onChange: checked => setIsActive(checked),
                  style: { backgroundColor: isActive ? '#52C93C' : '#FF4D4F' },
                }}
              />
            )}
          </Col>

          <Col span={6} offset={2}>
            <ProFormDigit
              name="ageGroup"
              label="AgeGroup"
              min={1}
              rules={[{ required: true, message: 'Please input your ageGroup!' }]}
            />
          </Col>
        </Row>

        <Row gutter={10}>
          <Col span={8}>
            <ProFormDigit
              name="maxStudent"
              label="MaxStudent"
              min={1}
              rules={[{ required: true, message: "Please input course's MaxStudent!" }]}
            />
          </Col>

          <Col span={8} offset={1}>
            <ProFormDigit
              name="pricePerSession"
              label="PricePerSession"
              min={1}
              rules={[{ required: true, message: "Please input course's pricePerSession!" }]}
            />
          </Col>

          <Col span={4} offset={1}>
            <ProFormSelect
              name="teacher"
              label="TeacherOfCourse"
              mode="tags"
              placeholder="Please select"
              options={options}
              rules={[{ required: true, message: "Please input course' teacher!" }]}
            />
          </Col>
        </Row>

        <ProFormTextArea
          name="description"
          label="Description"
          rules={[{ required: true, message: 'Please input your Description!' }]}
        />

        <Row gutter={16}>
          <Col>
            <ProForm.Item name="thumbnail" label="Image of Course" getValueFromEvent={normFile}>
              <ImgCrop rotationSlider>
                <Upload
                  maxCount={1}
                  beforeUpload={beforeUpload}
                  multiple={false}
                  listType="picture-card"
                  fileList={fileListThumbnail}
                  onChange={onChange}
                  customRequest={options => handleUploadFile(options)}
                  onPreview={onPreview}
                >
                  {fileListThumbnail.length < 2 && '+ Upload'}
                </Upload>
              </ImgCrop>
            </ProForm.Item>
          </Col>

          <Col offset={1} span={8}>
            <ProFormDigit
              name="totalSessions"
              label="TotalSessions"
              min={1}
              rules={[{ required: true, message: "Please input course's totalSessions!" }]}
            />
          </Col>

          <Col offset={1} span={8}>
            <ProFormDateRangePicker
              name="time"
              label="Start and end Date"
              fieldProps={{
                format: 'YYYY-MM-DD',
                onChange: (_, dateString) => setTimeLine(dateString as [string, string]),
              }}
            />
          </Col>
        </Row>

        <ProForm.Item
          name="information"
          label="Tổng quan khóa học"
          rules={[{ required: true, message: 'Vui lòng nhập tổng quan về khóa học!' }]}
        >
          <MDEditor
            value={valueInfo}
            onChange={value => setValueInfo(value as string)}
            height={300}
            preview="edit"
            data-color-mode="light"
          />
        </ProForm.Item>

        <ProForm.Item
          name="program"
          label="Chương trình học"
          rules={[{ required: true, message: 'Vui lòng nhập chương trình của khóa học!' }]}
        >
          <MDEditor
            value={valueProgram}
            onChange={value => setValueProgram(value as string)}
            preview="edit"
            data-color-mode="light"
          />
        </ProForm.Item>
      </ProForm>
    </Modal>
  );
};

export default CreateCourse;
