import {
  ADMIN_ROLE_ID,
  PARENT_ROLE_ID,
  STUDENT_ROLE_ID,
  TEACHER_ROLE_ID,
  USER_ROLE_ID,
} from '@/components/context/app.constant';
import {
  createClass,
  createClassSchedule,
  createUser,
  createVoucherAPI,
  getClassAPI,
  getCoursesAPI,
  getCurriculumAPI,
  getStudentAPI,
  getUserAPI,
  updateVoucherAPI,
} from '@/services/api';
import { PieChartOutlined, PlusOutlined } from '@ant-design/icons';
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
  type DatePickerProps,
  type FormProps,
  type GetProps,
  type SelectProps,
} from 'antd';
import type { InputRef, RadioChangeEvent } from 'antd/lib';
import dayjs from 'dayjs';
import { useEffect, useRef, useState } from 'react';

interface IProps {
  openModalUpdate: boolean;
  setOpenModalUpdate: (v: boolean) => void;
  refreshTable: () => void;
  dataVoucher: IVoucher | null;
  setDataVoucher: (v: IVoucher | null) => void;
}

type FieldType = {
  _id: string;
  code: string;
  type: string;
  value: number;
  description: string;
  time: string[];
  maxUsage: number;
  appliedToStudent: string[];
  appliedToCourse: string[];
  isActive: boolean;
};

type RangePickerProps = GetProps<typeof DatePicker.RangePicker>;

const { RangePicker } = DatePicker;

const UpdateCourseAd = (props: IProps) => {
  const { dataVoucher, openModalUpdate, refreshTable, setDataVoucher, setOpenModalUpdate } = props;
  const [isSubmit, setIsSubmit] = useState<boolean>(false);
  const [isChecked, setIsChecked] = useState<boolean>(true);
  const [isActive, setIsActive] = useState<boolean>(true);
  const [listCourse, setListCourse] = useState<string[] | null>(null);
  const [listStudent, setListStudent] = useState<string[] | null>(null);
  const [timeLine, setTimeLine] = useState<string[]>([]);
  const { message } = App.useApp();
  const [form] = Form.useForm();

  const handleChange = (value: string[]) => {
    // console.log(`selected ${value}`);
  };

  const optionsCourse: SelectProps['options'] = listCourse as any;
  const optionsStudent: SelectProps['options'] = listStudent as any;

  useEffect(() => {
    const fetchListCourse = async () => {
      const res = await getCoursesAPI('');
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

    const fetchListStudent = async () => {
      const res = await getStudentAPI();
      if (res.data) {
        const listStudent = (res as any).data.map((user: IUserModal) => {
          return {
            label: user.name,
            value: user._id,
          };
        });
        setListStudent(listStudent as any);
      }
    };
    fetchListStudent();
  }, []);

  useEffect(() => {
    form.setFieldsValue({
      _id: dataVoucher?._id,
      code: dataVoucher?.code,
      description: dataVoucher?.description,
      value: dataVoucher?.value,
      maxUsage: dataVoucher?.maxUsage,
      appliedToCourse: dataVoucher?.appliedToCourse,
      appliedToStudent: dataVoucher?.appliedToStudent,
    });

    setIsActive(dataVoucher?.isActive!);
    setTimeLine([
      dayjs(dataVoucher?.validFrom, 'YYYY-MM-DD') as any,
      dayjs(dataVoucher?.validUntil, 'YYYY-MM-DD') as any,
    ]);
    setIsChecked(dataVoucher?.type == 'FIXED' ? true : false);
  }, [dataVoucher]);

  useEffect(() => {
    if (!openModalUpdate) {
      setDataVoucher(null);
      form.resetFields();
    }
  }, [openModalUpdate]);

  const handleCancel = () => {
    setOpenModalUpdate(false);
    form.resetFields();
  };

  const onFinish: FormProps<FieldType>['onFinish'] = async values => {
    const { appliedToCourse, appliedToStudent, code, description, maxUsage, value, _id } = values;
    const type = isChecked ? 'FIXED' : 'PERCENT';
    const validFrom = timeLine[0];
    const validUntil = timeLine[1];
    setIsSubmit(true);
    const res = await updateVoucherAPI(
      _id,
      code,
      type,
      value,
      description,
      validFrom,
      validUntil,
      maxUsage,
      appliedToStudent,
      appliedToCourse,
      isActive
    );
    if (res.data) {
      message.success('Tạo voucher thành công!');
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
        width={'40%'}
        open={openModalUpdate}
        onOk={() => {
          form.submit();
        }}
        onCancel={handleCancel}
        confirmLoading={isSubmit}
      >
        <div className="heading">
          <h2 className="text text-large">Cập nhật voucher</h2>
          <Divider />
        </div>
        <Form form={form} name="register-form" onFinish={onFinish} autoComplete="off">
          <Form.Item<FieldType> label="ID" name="_id" hidden>
            <Input disabled />
          </Form.Item>
          <Form.Item<FieldType>
            label="Mã Code"
            name="code"
            rules={[{ required: true, message: 'Please input code!' }]}
          >
            <Input placeholder="Nhập mã code vd: LVL1057" />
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
              <Form.Item<FieldType> label="Chọn loại giảm giá" name="type">
                <Switch
                  checkedChildren="FIXED"
                  unCheckedChildren="PERCENT"
                  checked={isChecked}
                  onChange={checked => setIsChecked(checked)}
                  style={{
                    backgroundColor: isChecked ? '#52C93C' : 'brown',
                  }}
                />
              </Form.Item>
            </Col>

            <Col span={12} offset={2}>
              <Form.Item<FieldType>
                label="Nhập giá giảm"
                name="value"
                rules={[{ required: true, message: 'Please input value discount!' }]}
              >
                <InputNumber
                  controls={false}
                  style={{ width: '100%' }}
                  formatter={value => {
                    const numeric = value?.toString().replace(/\D/g, '');
                    if (!numeric) return '';
                    const formatted = Number(numeric).toLocaleString('en-US');
                    return formatted;
                  }}
                  parser={value => value?.replace(/,/g, '') || ''}
                  addonAfter={
                    <span style={{ fontSize: '12px', position: 'relative', top: '2px' }}>
                      {isChecked ? 'VNĐ' : '%'}
                    </span>
                  }
                />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item<FieldType> label="Select Courses" name="appliedToCourse">
            <Select
              mode="tags"
              style={{ width: '100%' }}
              placeholder="Tags Courses"
              // onChange={handleChange}
              options={optionsCourse}
              optionFilterProp="label"
            />
          </Form.Item>

          <Form.Item<FieldType> label="Select students" name="appliedToStudent">
            <Select
              mode="tags"
              style={{ width: '100%' }}
              placeholder="Tags Students"
              // onChange={handleChange}
              optionFilterProp="label"
              options={optionsStudent}
            />
          </Form.Item>

          <Row>
            <Col span={10}>
              <Form.Item<FieldType> label="Chọn loại giảm giá" name="isActive">
                <Switch
                  checkedChildren="Active"
                  unCheckedChildren="Closed"
                  checked={isActive}
                  onChange={checked => setIsActive(checked)}
                  style={{
                    backgroundColor: isActive ? '#52C93C' : 'red',
                  }}
                />
              </Form.Item>
            </Col>

            <Col span={12} offset={2}>
              <Form.Item<FieldType>
                label="Nhập số lần sử dụng"
                name="maxUsage"
                rules={[{ required: true, message: 'Please input count usage!' }]}
              >
                <InputNumber controls={false} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item<FieldType> label="Start and end Date" name="time">
            <RangePicker
              format="YYYY-MM-DD"
              defaultValue={[
                dayjs(dataVoucher?.validFrom, 'YYYY-MM-DD'),
                dayjs(dataVoucher?.validUntil, 'YYYY-MM-DD'),
              ]}
              onChange={(value, dateString) => {
                setTimeLine(dateString ? dateString : timeLine);
              }}
            />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default UpdateCourseAd;
