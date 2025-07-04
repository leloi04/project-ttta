import { useCurrentApp } from '@/components/context/app.context';
import { updatePasswordAPI } from '@/services/api';
import { App, Button, Col, Form, Input, Row, type FormProps } from 'antd';
import { useEffect, useState } from 'react';

type FieldType = {
  email: string;
  oldPassword: string;
  newPassword: string;
};

interface IProps {
  setModalUpdateInfo: (v: boolean) => void;
}

const UserChangePassword = (props: IProps) => {
  const { setModalUpdateInfo } = props;
  const { message } = App.useApp();
  const { user } = useCurrentApp();
  const [isSubmit, setIsSubmit] = useState<boolean>(false);
  const [form] = Form.useForm();

  useEffect(() => {
    form.setFieldsValue({
      email: user?.email,
    });
  }, []);

  const onFinish: FormProps<FieldType>['onFinish'] = async values => {
    const { email, oldPassword, newPassword } = values;
    setIsSubmit(true);
    const res = await updatePasswordAPI(email, oldPassword, newPassword);
    if (res.data) {
      setModalUpdateInfo(false);
      form.setFieldsValue({
        email: user?.email,
        oldpass: '',
        newpass: '',
      });
      message.success('Cập nhật mật khẩu của người dùng thành công!');
    } else {
      message.error(res.message);
    }
    setIsSubmit(false);
  };

  return (
    <>
      <Row>
        <Col span={12}>
          <Form form={form} onFinish={onFinish} autoComplete="off">
            <Form.Item<FieldType>
              label="Email"
              name="email"
              layout="vertical"
              style={{ marginBottom: 50 }}
            >
              <Input disabled />
            </Form.Item>

            <Form.Item<FieldType>
              label="Mật khẩu hiện tại"
              name="oldPassword"
              layout="vertical"
              style={{ marginBottom: 50 }}
              rules={[{ required: true, message: 'Sai mật khẩu!' }]}
            >
              <Input.Password />
            </Form.Item>

            <Form.Item<FieldType>
              label="Mật khẩu mới"
              name="newPassword"
              layout="vertical"
              style={{ marginBottom: 50 }}
              rules={[{ required: true, message: 'Vui lòng nhập mật khẩu mới!' }]}
            >
              <Input.Password />
            </Form.Item>
          </Form>

          <Button style={{ marginTop: 50 }} onClick={() => form.submit()}>
            Cập nhật
          </Button>
        </Col>
      </Row>
    </>
  );
};

export default UserChangePassword;
