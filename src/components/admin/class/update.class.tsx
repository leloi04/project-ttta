import {
  ADMIN_ROLE_ID,
  PARENT_ROLE_ID,
  STUDENT_ROLE_ID,
  TEACHER_ROLE_ID,
  USER_ROLE_ID,
} from '@/components/context/app.constant';
import {
  createClass,
  createUser,
  getCoursesAPI,
  getCurriculumAPI,
  updateClassAPI,
} from '@/services/api';
import { PieChartOutlined } from '@ant-design/icons';
import {
  App,
  Col,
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
  type FormProps,
  type SelectProps,
} from 'antd';
import type { RadioChangeEvent } from 'antd/lib';
import { useEffect, useState } from 'react';

interface IProps {
  openModalUpdate: boolean;
  setOpenModalUpdate: (v: boolean) => void;
  refreshTable: () => void;
  setDataClass: (v: IClass | null) => void;
  dataClass: IClass | null;
}

type FieldType = {
  _id: string;
  name: string;
  code: number;
  year: number;
  isOpen: boolean;
  description: string;
  teachers?: string[];
  students?: string[];
  studyMethod: string;
  courseId?: string;
  curriculumId?: string;
  totalStudent: number;
};

const UpdateClass = (props: IProps) => {
  const { dataClass, openModalUpdate, refreshTable, setDataClass, setOpenModalUpdate } = props;
  const [isSubmit, setIsSubmit] = useState<boolean>(false);
  const [valueStudyMethod, setValueStudyMethod] = useState<string>('offline');
  const [isActive, setIsActive] = useState<boolean>(true);
  const [listCourse, setListCourse] = useState<string[] | null>(null);
  const [listCurriculum, setListCurriculum] = useState<string[] | null>(null);
  const { message } = App.useApp();
  const [form] = Form.useForm();

  const options: SelectProps['options'] = listCourse as any;
  const optionCurriculums: SelectProps['options'] = listCurriculum as any;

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

    const fetchListCurriculum = async () => {
      const res = await getCurriculumAPI('pageSize=10000');
      if (res.data && res.data.result) {
        const listCurriculum = res.data.result.map(curriculum => {
          return {
            label: curriculum.name,
            value: curriculum._id,
          };
        });
        setListCurriculum(listCurriculum as any);
      }
    };
    fetchListCurriculum();
  }, []);

  useEffect(() => {
    form.setFieldsValue({
      _id: dataClass?._id,
      name: dataClass?.name,
      code: dataClass?.code,
      year: dataClass?.year,
      description: dataClass?.description,
      courseId: dataClass?.courseId?._id,
      curriculumId: dataClass?.curriculumId?._id,
      totalStudent: dataClass?.totalStudent,
    });

    setIsActive(dataClass?.isOpen as any);
    setValueStudyMethod(dataClass?.studyMethod as any);
  }, [dataClass]);

  useEffect(() => {
    if (!openModalUpdate) {
      form.resetFields();
    }
  }, [openModalUpdate]);

  const handleCancel = () => {
    form.resetFields();
    setDataClass(null);
    setOpenModalUpdate(false);
  };

  const onChange = (e: RadioChangeEvent) => {
    setValueStudyMethod(e.target.value);
  };

  const onFinish: FormProps<FieldType>['onFinish'] = async values => {
    let studyMethod = valueStudyMethod;
    let isOpen = isActive;
    const { _id, code, description, name, totalStudent, year, courseId, curriculumId } = values;
    setIsSubmit(true);
    const res = await updateClassAPI(
      _id,
      name,
      code,
      year,
      isOpen,
      description,
      studyMethod,
      courseId as any,
      curriculumId as any,
      totalStudent
    );
    if (res.data) {
      message.success('Cập nhật thông tin lớp học thành công!');
      form.resetFields();
      setOpenModalUpdate(false);
      refreshTable();
    } else {
      message.error((res as any).message);
    }
    setIsSubmit(false);
  };

  return (
    <>
      <Modal
        open={openModalUpdate}
        onOk={() => {
          form.submit();
        }}
        onCancel={handleCancel}
        confirmLoading={isSubmit}
        style={{ width: '110%' }}
      >
        <div className="heading">
          <h2 className="text text-large">Cập nhật lớp học</h2>
          <Divider />
        </div>
        <Form form={form} name="register-form" onFinish={onFinish} autoComplete="off">
          <Form.Item<FieldType> label="ID" name="_id" hidden>
            <Input disabled />
          </Form.Item>

          <Form.Item<FieldType>
            label="ClassName"
            name="name"
            rules={[{ required: true, message: 'Please input name class!' }]}
          >
            <Input />
          </Form.Item>

          <Row>
            <Col>
              <Form.Item<FieldType>
                label="ClassCode"
                name="code"
                rules={[{ required: true, message: 'Please input code class!' }]}
              >
                <InputNumber controls={false} style={{ width: '80px' }} />
              </Form.Item>
            </Col>

            <Col>
              <Form.Item<FieldType>
                label="Year"
                name="year"
                rules={[{ required: true, message: 'Please input learn year !' }]}
                style={{ marginLeft: '5px' }}
              >
                <InputNumber style={{ width: '80px' }} controls={false} />
              </Form.Item>
            </Col>

            <Col>
              <Form.Item<FieldType> style={{ marginLeft: '10px' }} label="Status" name="isOpen">
                <Switch
                  checkedChildren="Active"
                  unCheckedChildren="Closed"
                  checked={isActive}
                  onChange={checked => setIsActive(checked)}
                  style={{
                    backgroundColor: isActive ? '#52C93C' : '#FF4D4F',
                  }}
                />
              </Form.Item>
            </Col>
          </Row>

          <Row>
            <Col>
              <Form.Item<FieldType> label="StudyMethod" name="studyMethod">
                <Radio.Group
                  onChange={onChange}
                  value={valueStudyMethod}
                  defaultValue={'offline'}
                  options={[
                    {
                      value: 'offline',
                      className: 'option-1',
                      label: (
                        <Flex gap="small" justify="center" align="center" vertical>
                          Offline
                        </Flex>
                      ),
                    },
                    {
                      value: 'online',
                      className: 'option-2',
                      label: (
                        <Flex gap="small" justify="center" align="center" vertical>
                          Online
                        </Flex>
                      ),
                    },
                  ]}
                />
              </Form.Item>
            </Col>

            <Col offset={1}>
              <Form.Item<FieldType>
                label="TotalStudent"
                name="totalStudent"
                rules={[{ required: true, message: 'Please input totalStudent !' }]}
              >
                <InputNumber controls={false} />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item<FieldType>
            label="Description"
            name="description"
            rules={[{ required: true, message: "Please input class's description!" }]}
          >
            <Input.TextArea />
          </Form.Item>

          <Form.Item<FieldType> label="Course" name="courseId">
            <Select
              mode="tags"
              style={{ width: '100%' }}
              placeholder="Tags Courses"
              // onChange={handleChange}
              maxCount={1}
              options={options}
            />
          </Form.Item>

          <Form.Item<FieldType> label="Curriculum" name="curriculumId">
            <Select
              mode="tags"
              style={{ width: '100%' }}
              placeholder="Tags Curriculums"
              // onChange={handleChange}
              maxCount={1}
              options={optionCurriculums}
            />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default UpdateClass;
