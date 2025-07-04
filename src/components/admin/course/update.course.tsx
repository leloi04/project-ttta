import { createCourse, getListTeacherAPI, updateCourseAPI, updateFileAPI } from '@/services/api';
import {
  App,
  Col,
  DatePicker,
  Divider,
  Form,
  Input,
  InputNumber,
  Modal,
  Row,
  Select,
  Switch,
  Upload,
  type DatePickerProps,
  type FormProps,
  type GetProp,
  type GetProps,
  type SelectProps,
  type UploadFile,
  type UploadProps,
} from 'antd';
import { useEffect, useState } from 'react';
import ImgCrop from 'antd-img-crop';
import type { UploadRequestOption as RcCustomRequestOptions } from 'rc-upload/es/interface';
import { MAX_UPLOAD_IMAGE_SIZE } from '@/services/helper';
import { v4 as uuidv4 } from 'uuid';
import dayjs from 'dayjs';

interface IProps {
  openModalUpdate: boolean;
  setOpenModalUpdate: (v: boolean) => void;
  refreshTable: () => void;
  setDataCourse: (v: ICourseModal | null) => void;
  dataCourse: ICourseModal | null;
}

type FileType = Parameters<GetProp<UploadProps, 'beforeUpload'>>[0];

const { RangePicker } = DatePicker;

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
  isOpen: boolean;
  thumbnail: string;
  time: string[];
  totalSessions: number;
  _id: string;
};

const UpdateCourse = (props: IProps) => {
  const { dataCourse, refreshTable, openModalUpdate, setDataCourse, setOpenModalUpdate } = props;
  const [isSubmit, setIsSubmit] = useState<boolean>(false);
  const [isActive, setIsActive] = useState<boolean>(true);
  const [listTeacher, setListTeacher] = useState<string[]>([]);
  const [fileListThumbnail, setFileListThumbnail] = useState<UploadFile[]>([]);
  const [thumbnailImage, setThumbnailImage] = useState<string>('');
  const [timeLine, setTimeLine] = useState<string[]>([]);
  const { message } = App.useApp();
  const [form] = Form.useForm();

  const options: SelectProps['options'] = listTeacher as any;

  useEffect(() => {
    let imgThumbnail: any = {};
    if (dataCourse?.thumbnail) {
      imgThumbnail = {
        uid: uuidv4(),
        name: dataCourse?.thumbnail,
        status: 'done',
        url: `${import.meta.env.VITE_BACKEND_URL}/images/courses/${dataCourse?.thumbnail}`,
      };
    }
    setFileListThumbnail(imgThumbnail ? [imgThumbnail] : []);

    form.setFieldsValue({
      thumbnail: imgThumbnail,
      name: dataCourse?.name,
      ageGroup: dataCourse?.ageGroup,
      description: dataCourse?.description,
      maxStudent: dataCourse?.maxStudent,
      teacher: dataCourse?.teacher._id,
      pricePerSession: dataCourse?.pricePerSession,
      totalSessions: dataCourse?.totalSessions,
      _id: dataCourse?._id,
    });

    setIsActive(dataCourse?.isOpen!);
    setThumbnailImage(dataCourse?.thumbnail as any);
  }, [dataCourse]);

  useEffect(() => {
    if (!openModalUpdate) {
      form.resetFields();
      setFileListThumbnail([]);
    }
  }, [openModalUpdate]);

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
    const {
      name,
      ageGroup,
      description,
      maxStudent,
      teacher,
      pricePerSession,
      totalSessions,
      _id,
    } = values;
    const isOpen = isActive;
    const startDate = new Date(timeLine[0]);
    const endDate = new Date(timeLine[1]);
    const thumbnail = thumbnailImage ?? '';
    setIsSubmit(true);
    const res = await updateCourseAPI(
      _id,
      name,
      ageGroup,
      description,
      maxStudent,
      teacher as any,
      pricePerSession,
      isOpen,
      startDate,
      endDate,
      thumbnail,
      totalSessions
    );
    if (res.data) {
      message.success('Thêm mới course thành công!');
      form.resetFields();
      setOpenModalUpdate(false);
      setFileListThumbnail([]);
      refreshTable();
    } else {
      message.error((res as any).message);
    }
    setIsSubmit(false);
  };

  const handleCancel = () => {
    form.resetFields();
    setFileListThumbnail([]);
    setDataCourse(null);
    setOpenModalUpdate(false);
  };

  return (
    <Row>
      <Modal
        open={openModalUpdate}
        onOk={() => {
          form.submit();
        }}
        onCancel={handleCancel}
        confirmLoading={isSubmit}
      >
        <div className="heading">
          <h2 className="text text-large">Thêm mới khóa học</h2>
          <Divider />
        </div>
        <Row>
          <Form
            style={{ width: '100vh' }}
            form={form}
            name="register-form"
            onFinish={onFinish}
            autoComplete="off"
          >
            <Form.Item<FieldType> label="ID" name="_id" hidden>
              <Input disabled />
            </Form.Item>

            <Form.Item<FieldType>
              label="CourseName"
              name="name"
              rules={[{ required: true, message: 'Please input your courseName!' }]}
            >
              <Input />
            </Form.Item>

            <Row>
              <Col span={8}>
                <Form.Item<FieldType>
                  label="AgeGroup"
                  name="ageGroup"
                  rules={[{ required: true, message: 'Please input your ageGroup!' }]}
                >
                  <InputNumber min={1} />
                </Form.Item>
              </Col>

              <Col span={8} offset={4}>
                <Form.Item<FieldType>
                  label="MaxStudent"
                  name="maxStudent"
                  rules={[{ required: true, message: "Please input course's MaxStudent!" }]}
                >
                  <InputNumber min={1} />
                </Form.Item>
              </Col>
            </Row>

            <Row>
              <Col span={8}>
                <Form.Item<FieldType>
                  label="PricePerSession"
                  name="pricePerSession"
                  rules={[{ required: true, message: "Please input course's pricePerSession!" }]}
                >
                  <InputNumber min={1} />
                </Form.Item>
              </Col>

              <Col span={8} offset={4}>
                <Form.Item<FieldType> label="Status" name="isOpen">
                  <Switch
                    checkedChildren="Active"
                    unCheckedChildren="Closed"
                    defaultChecked={dataCourse?.isOpen}
                    checked={isActive}
                    onChange={checked => setIsActive(checked)}
                    style={{
                      backgroundColor: isActive ? '#52C93C' : '#FF4D4F',
                    }}
                  />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item<FieldType>
              label="Description"
              name="description"
              rules={[{ required: true, message: 'Please input your Description!' }]}
            >
              <Input.TextArea />
            </Form.Item>

            <Form.Item<FieldType>
              label="TeacherOfCourse"
              name="teacher"
              rules={[{ required: true, message: "Please input course' teacher!" }]}
            >
              <Select
                mode="multiple"
                style={{ width: '100%' }}
                placeholder="Please select"
                // onChange={handleChange}
                options={options}
              />
            </Form.Item>

            <Form.Item<FieldType>
              label="Image of Course"
              name="thumbnail"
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

            <Form.Item<FieldType>
              label="TotalSessions"
              name="totalSessions"
              rules={[{ required: true, message: "Please input course's totalSessions!" }]}
            >
              <InputNumber min={1} />
            </Form.Item>

            <Form.Item<FieldType> label="Start and end Date" name="time">
              <RangePicker
                format="YYYY-MM-DD"
                defaultValue={[
                  dayjs(dataCourse?.startDate, 'YYYY-MM-DD'),
                  dayjs(dataCourse?.endDate, 'YYYY-MM-DD'),
                ]}
                onChange={(value, dateString) => {
                  setTimeLine(dateString);
                }}
              />
            </Form.Item>
          </Form>
        </Row>
      </Modal>
    </Row>
  );
};

export default UpdateCourse;
