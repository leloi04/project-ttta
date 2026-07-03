import {
  createCourseAdAPI,
  createVoucherAPI,
  getClassAPI,
  getCoursesAPI,
  getCurriculumAPI,
  getStudentAPI,
  getUserAPI,
  updateFileAPI,
} from '@/services/api';
import {
  App,
  Button,
  Col,
  DatePicker,
  Divider,
  Flex,
  Form,
  Input,
  InputNumber,
  message,
  Modal,
  Radio,
  Row,
  Select,
  Space,
  Switch,
  Tag,
  Upload,
  type DatePickerProps,
  type FormProps,
  type GetProp,
  type GetProps,
  type SelectProps,
  type UploadFile,
  type UploadProps,
} from 'antd';
import type { InputRef, RadioChangeEvent } from 'antd/lib';
import dayjs from 'dayjs';
import { useEffect, useRef, useState } from 'react';
import type { UploadRequestOption as RcCustomRequestOptions } from 'rc-upload/es/interface';
import { MAX_UPLOAD_IMAGE_SIZE } from '@/services/helper';
import ImgCrop from 'antd-img-crop';

interface IProps {
  openModal: boolean;
  setOpenModal: (v: boolean) => void;
  refreshTable: () => void;
}

type FieldType = {
  title: string;
  description: string;
  type: string;
  targetCourseId: string;
  time: string[];
  imageUrl: string;
};

type RangePickerProps = GetProps<typeof DatePicker.RangePicker>;

type FileType = Parameters<GetProp<UploadProps, 'beforeUpload'>>[0];

const { RangePicker } = DatePicker;

const CreateCourseAd = (props: IProps) => {
  const { openModal, refreshTable, setOpenModal } = props;
  const [isSubmit, setIsSubmit] = useState<boolean>(false);
  const [isChecked, setIsChecked] = useState<boolean>(true);
  const [listCourse, setListCourse] = useState<string[] | null>(null);
  const [timeLine, setTimeLine] = useState<string[]>([]);
  const [fileListThumbnail, setFileListThumbnail] = useState<UploadFile[]>([]);
  const [thumbnailImage, setThumbnailImage] = useState<string>('');
  const { message } = App.useApp();
  const [form] = Form.useForm();

  const handleChange = (value: string[]) => {
    // console.log(`selected ${value}`);
  };

  const optionsCourse: SelectProps['options'] = listCourse as any;

  useEffect(() => {
    const fetchListCourse = async () => {
      const res = await getCoursesAPI('pageSize=10000');
      if (res.data && res.data.result) {
        const listCourse = res.data.result.map(course => {
          return {
            label: course.name,
            value: course._id,
          };
        });
        setListCourse(listCourse as any);
      }
    };
    fetchListCourse();
  }, []);

  const handleCancel = () => {
    setOpenModal(false);
    form.resetFields();
  };

  const onFinish: FormProps<FieldType>['onFinish'] = async values => {
    const { description, targetCourseId, title } = values;
    const type = isChecked ? 'SLIDER' : 'POPUP';
    const imageUrl = thumbnailImage ?? '';
    const startDate = timeLine[0];
    const endDate = timeLine[1];
    setIsSubmit(true);
    const res = await createCourseAdAPI(
      title,
      description,
      imageUrl,
      type,
      targetCourseId,
      startDate,
      endDate
    );
    if (res.data) {
      message.success('Tạo slider or popup thành công!');
      form.resetFields();
      setOpenModal(false);
      refreshTable();
    } else {
      message.error((res as any).message);
    }
    setIsSubmit(false);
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
    const res = await updateFileAPI(file, isChecked ? 'sliders' : 'popup');

    if (res && res.data) {
      const uploadedFile: any = {
        uid: file.uid,
        name: (res as any).data?.fileName,
        status: 'done',
        url: `${import.meta.env.VITE_BACKEND_URL}/images/${isChecked ? 'sliders' : 'popup'}/${(res as any).data?.fileName}`,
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

  const onChange: UploadProps['onChange'] = ({ fileList: newFileList }) => {
    setFileListThumbnail(newFileList);
  };

  return (
    <>
      <Modal
        width={'40%'}
        open={openModal}
        onOk={() => {
          form.submit();
        }}
        onCancel={handleCancel}
        confirmLoading={isSubmit}
      >
        <div className="heading">
          <h2 className="text text-large">Tạo mới slider or popup</h2>
          <Divider />
        </div>
        <Form form={form} name="register-form" onFinish={onFinish} autoComplete="off">
          <Form.Item<FieldType>
            label="Tiêu đề"
            name="title"
            rules={[{ required: true, message: 'Please input title!' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item<FieldType>
            label="Mô tả"
            name="description"
            rules={[{ required: true, message: 'Please input description!' }]}
          >
            <Input.TextArea />
          </Form.Item>
          <Row>
            <Col span={10}>
              <Form.Item<FieldType> label="Chọn kiểu hiển thị" name="type">
                <Switch
                  checkedChildren="SLIDER"
                  unCheckedChildren="POPUP"
                  checked={isChecked}
                  onChange={checked => setIsChecked(checked)}
                  style={{
                    backgroundColor: isChecked ? '#52C93C' : 'brown',
                  }}
                />
              </Form.Item>
            </Col>

            <Col>
              <Form.Item<FieldType>
                label="Image of Course Ad"
                name="imageUrl"
                getValueFromEvent={normFile}
              >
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
              </Form.Item>
            </Col>
          </Row>
          <Form.Item<FieldType> label="Select targetCourses" name="targetCourseId">
            <Select
              mode="tags"
              style={{ width: '100%' }}
              placeholder="Tags Courses"
              // onChange={handleChange}
              options={optionsCourse}
              optionFilterProp="label"
            />
          </Form.Item>

          <Form.Item<FieldType> label="Start and end Date" name="time">
            <RangePicker
              format="YYYY-MM-DD"
              onChange={(value, dateString) => {
                setTimeLine(dateString);
              }}
            />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default CreateCourseAd;
