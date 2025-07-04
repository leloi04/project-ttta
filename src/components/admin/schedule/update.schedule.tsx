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
  getClassAPI,
  getCoursesAPI,
  getCurriculumAPI,
  updateClassSchedule,
} from '@/services/api';
import { FORMAT_DATE } from '@/services/helper';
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
  dataClassSchedule: ISchedule | null;
  setDataClassSchedule: (v: ISchedule | null) => void;
  refreshTable: () => void;
}

type FieldType = {
  _id: string;
  classId: string;
  daysOfWeek: string[];
  timeLine: string;
  rangeDate: string[];
  studyMethod: string;
};

type RangePickerProps = GetProps<typeof DatePicker.RangePicker>;

const { RangePicker } = DatePicker;

const UpdateClassSchedule = (props: IProps) => {
  const {
    openModalUpdate,
    refreshTable,
    setDataClassSchedule,
    dataClassSchedule,
    setOpenModalUpdate,
  } = props;
  const [isSubmit, setIsSubmit] = useState<boolean>(false);
  const [isChecked, setIsChecked] = useState<boolean>(true);
  const [listClass, setListClass] = useState<string[] | null>(null);
  const [date, setDate] = useState<string>('');
  const { message } = App.useApp();
  const [form] = Form.useForm();

  const optionsDayofWeek = [];

  const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

  for (let i = 0; i < 7; i++) {
    optionsDayofWeek.push({
      value: i,
      label: days[i],
    });
  }

  const timeLearn = ['7:00-9:30', '9:30-12:00', '12:30-15:00', '15:00-17:30', '18:00-21:30'];
  const [items, setItems] = useState<string[]>(timeLearn);
  const [name, setName] = useState('');
  const inputRef = useRef<InputRef>(null);

  const onNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  };

  const addItem = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    e.preventDefault();
    setItems([...items, name]);
    setName('');
    setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  };

  const handleChange = (value: string[]) => {
    // console.log(`selected ${value}`);
  };

  useEffect(() => {
    const fetchListClass = async () => {
      const res = await getClassAPI('');
      if (res.data && res.data.result) {
        const listClass = res.data.result.map(item => {
          return {
            label: item.name,
            value: item._id,
          };
        });
        setListClass(listClass as any);
      }
    };
    fetchListClass();
  }, []);

  useEffect(() => {
    form.setFieldsValue({
      _id: dataClassSchedule?._id,
      classId: dataClassSchedule?.classId?._id,
      timeLine: `${dataClassSchedule?.startTime}-${dataClassSchedule?.endTime}`,
    });

    setIsChecked(dataClassSchedule?.studyMethod.toLocaleLowerCase() == 'offline' ? true : false);
  }, [dataClassSchedule]);

  useEffect(() => {
    if (!openModalUpdate) {
      setDataClassSchedule(null);
      form.resetFields();
    }
  }, [openModalUpdate]);

  const handleCancel = () => {
    setOpenModalUpdate(false);
    form.resetFields();
  };

  const onFinish: FormProps<FieldType>['onFinish'] = async values => {
    const { timeLine, classId, _id } = values;
    const getTime = timeLine.split('-');
    const startTime = getTime[0];
    const endTime = getTime[1];
    const studyMethod = isChecked ? 'offline' : 'online';
    const newDate = date ? date : dayjs(dataClassSchedule?.date).format(FORMAT_DATE);
    setIsSubmit(true);
    const res = await updateClassSchedule(_id, classId, startTime, endTime, newDate, studyMethod);
    if (res.data) {
      message.success('Cập nhật lịch học cho lớp học thành công!');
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
          <h2 className="text text-large">Tạo lịch học cho lớp học</h2>
          <Divider />
        </div>
        <Form form={form} name="register-form" onFinish={onFinish} autoComplete="off">
          <Form.Item<FieldType> label="ID" name="_id" hidden>
            <Input disabled />
          </Form.Item>

          <Form.Item<FieldType>
            label="Chọn lớp"
            name="classId"
            rules={[{ required: true, message: 'Please select one class!' }]}
          >
            <Select
              showSearch
              style={{ width: '100%' }}
              placeholder="Search to Select"
              optionFilterProp="label"
              options={listClass as any}
            />
          </Form.Item>

          <Form.Item<FieldType>
            label="Chọn ca học"
            name="timeLine"
            rules={[{ required: true, message: 'Please select one class!' }]}
          >
            <Select
              style={{ width: '100%' }}
              placeholder="select options"
              popupRender={menu => (
                <>
                  {menu}
                  <Divider style={{ margin: '8px 0' }} />
                  <Space style={{ padding: '0 8px 4px' }}>
                    <Input
                      placeholder="vd:12:30-15:00"
                      ref={inputRef}
                      value={name}
                      onChange={onNameChange}
                      onKeyDown={e => e.stopPropagation()}
                      required={true}
                    />
                    <Button type="text" icon={<PlusOutlined />} onClick={addItem}>
                      Add item
                    </Button>
                  </Space>
                </>
              )}
              options={items.map(item => ({ label: item, value: item }))}
            />
          </Form.Item>
          <Form.Item<FieldType> label="Chọn ngày học" name="rangeDate">
            <DatePicker
              onChange={(value, dateString) => {
                setDate(dateString as any);
              }}
              defaultValue={dayjs(dataClassSchedule?.date)}
            />
          </Form.Item>

          <Form.Item<FieldType> label="Status" name="studyMethod">
            <Switch
              checkedChildren="OFFLINE"
              unCheckedChildren="ONLINE"
              defaultChecked={true}
              onChange={v => setIsChecked(v)}
            />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default UpdateClassSchedule;
