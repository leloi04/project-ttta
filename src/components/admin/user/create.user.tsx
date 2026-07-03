import {
  ADMIN_ROLE_ID,
  PARENT_ROLE_ID,
  STUDENT_ROLE_ID,
  TEACHER_ROLE_ID,
  USER_ROLE_ID,
} from '@/components/context/app.constant';
import { createUser, getStudentAPI } from '@/services/api';
import { PieChartOutlined } from '@ant-design/icons';
import {
  App,
  Divider,
  Flex,
  Form,
  Input,
  message,
  Modal,
  Radio,
  Select,
  Space,
  type FormProps,
} from 'antd';
import type { RadioChangeEvent } from 'antd/lib';
import { useEffect, useState } from 'react';

interface IProps {
  openModal: boolean;
  setOpenModal: (v: boolean) => void;
  refreshTable: () => void;
}

type FieldType = {
  name: string;
  email: string;
  password: string;
  phone: string;
  gender: string;
  role: string;
  children?: string[];
  parent?: string[];
  qualification?: string;
  specialization?: string;
};

const CreateUser = (props: IProps) => {
  const { openModal, refreshTable, setOpenModal } = props;
  const [isSubmit, setIsSubmit] = useState<boolean>(false);
  const [valueGender, setValueGender] = useState<string>('male');
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
  const [valueRole, setValueRole] = useState<string>('');
  const [OPTIONS, setOPTIONS] = useState<IUserModal[]>([]);
  const { message } = App.useApp();
  const [form] = Form.useForm();

  useEffect(() => {
    const fetchData = async () => {
      const listUSer = await getStudentAPI();
      setOPTIONS(listUSer.data as any);
    };

    fetchData();
  }, []);

  const handleCancel = () => {
    setOpenModal(false);
    form.resetFields();
  };

  const onChange = (e: RadioChangeEvent) => {
    setValueGender(e.target.value);
  };

  const handleChange = (value: string) => {
    setValueRole(value);
  };

  const onFinish: FormProps<FieldType>['onFinish'] = async values => {
    const { name, email, password, phone, qualification, specialization } = values;
    const children = selectedStudents;
    let gender = valueGender;
    let role = valueRole;
    setIsSubmit(true);
    console.log({
      name,
      email,
      password,
      phone,
      gender,
      role,
      children,
      qualification,
      specialization,
    });
    const res = await createUser(
      name,
      email,
      password,
      phone,
      gender,
      role,
      qualification,
      specialization,
      children
    );
    if (res.data) {
      message.success('Thêm mới user thành công!');
      form.resetFields();
      setOpenModal(false);
      refreshTable();
    } else {
      message.error((res as any).message);
    }
    setIsSubmit(false);
  };

  const filteredOptions = OPTIONS.filter(o => !selectedStudents.includes(o._id));

  return (
    <>
      <Modal
        open={openModal}
        onOk={() => {
          form.submit();
        }}
        onCancel={handleCancel}
        confirmLoading={isSubmit}
      >
        <div className="heading">
          <h2 className="text text-large">Thêm tài khoản user</h2>
          <Divider />
        </div>
        <Form form={form} name="register-form" onFinish={onFinish} autoComplete="off">
          <Form.Item<FieldType>
            label="Username"
            name="name"
            rules={[{ required: true, message: 'Please input your username!' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item<FieldType>
            label="Email"
            name="email"
            rules={[
              { required: true, message: 'Please input your email!' },
              { type: 'email', message: 'email khong dung dinh dang!' },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item<FieldType>
            label="Password"
            name="password"
            rules={[{ required: true, message: 'Please input your password!' }]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item<FieldType>
            label="Phone"
            name="phone"
            rules={[{ required: true, message: 'Please input your phone!' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item<FieldType> label="Gender" name="gender">
            <Radio.Group
              onChange={onChange}
              value={valueGender}
              defaultValue={'male'}
              options={[
                {
                  value: 'male',
                  className: 'option-1',
                  label: (
                    <Flex gap="small" justify="center" align="center" vertical>
                      Male
                    </Flex>
                  ),
                },
                {
                  value: 'female',
                  className: 'option-2',
                  label: (
                    <Flex gap="small" justify="center" align="center" vertical>
                      Female
                    </Flex>
                  ),
                },
                {
                  value: 'other',
                  className: 'option-3',
                  label: (
                    <Flex gap="small" justify="center" align="center" vertical>
                      Other
                    </Flex>
                  ),
                },
              ]}
            />
          </Form.Item>

          <Form.Item<FieldType> label="Role" name="role">
            <Space wrap>
              <Select
                onChange={handleChange}
                defaultValue="STUDENT"
                style={{ width: 120 }}
                options={[
                  { value: STUDENT_ROLE_ID, label: 'STUDENT' },
                  { value: ADMIN_ROLE_ID, label: 'ADMIN' },
                  { value: TEACHER_ROLE_ID, label: 'TEACHER' },
                  { value: USER_ROLE_ID, label: 'USER' },
                  { value: PARENT_ROLE_ID, label: 'PARENT' },
                ]}
              />
            </Space>
          </Form.Item>

          {valueRole == TEACHER_ROLE_ID ? (
            <>
              <Form.Item<FieldType>
                label="Qualification"
                name="qualification"
                rules={[{ required: true, message: 'Please input your qualification!' }]}
              >
                <Input />
              </Form.Item>

              <Form.Item<FieldType>
                label="Specialization"
                name="specialization"
                rules={[{ required: true, message: 'Please input your specialization!' }]}
              >
                <Input />
              </Form.Item>
            </>
          ) : (
            ''
          )}

          {valueRole == PARENT_ROLE_ID ? (
            <>
              <Form.Item<FieldType> label="Children" name="children">
                <Select
                  mode="multiple"
                  placeholder="Chọn con"
                  labelInValue
                  value={selectedStudents.map(id => {
                    const user = filteredOptions.find(u => u._id === id);
                    return {
                      value: id,
                      label: user?.name || id,
                    };
                  })}
                  onChange={values => {
                    const ids = values.map(v => v.value);
                    setSelectedStudents(ids);
                  }}
                  options={filteredOptions.map(item => ({
                    value: item._id,
                    label: item.name,
                  }))}
                  optionFilterProp="label"
                />
              </Form.Item>
            </>
          ) : (
            ''
          )}
        </Form>
      </Modal>
    </>
  );
};

export default CreateUser;
