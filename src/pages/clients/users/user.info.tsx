import { useCurrentApp } from '@/components/context/app.context';
import { getUserByIdAPI, updateFileAPI, updateUserAPI } from '@/services/api';
import { AntDesignOutlined, UploadOutlined } from '@ant-design/icons';
import {
  App,
  Avatar,
  Button,
  Col,
  Form,
  Input,
  Row,
  Upload,
  type FormProps,
  type UploadFile,
} from 'antd';
import { useEffect, useState } from 'react';
import type { UploadRequestOption as RcCustomRequestOptions } from 'rc-upload/es/interface';
import { TEACHER_ROLE_ID } from '@/components/context/app.constant';

type FieldType = {
  _id: string;
  name: string;
  phone: string;
  email: string;
  qualification: string;
  specialization: string;
};

interface IProps {
  setModalUpdateInfo: (v: boolean) => void;
}

const UserInfo = (props: IProps) => {
  const { setModalUpdateInfo } = props;
  const { message } = App.useApp();
  const { user, setUser } = useCurrentApp();
  const [avatarUrl, setAvatarUrl] = useState<string>(user?.avatar ?? '');
  const [valueGender, setValueGender] = useState<string>('');
  const [isSubmit, setIsSubmit] = useState<boolean>(false);
  const [form] = Form.useForm();

  const urlAvatar = `${import.meta.env.VITE_BACKEND_URL}/images/avatar/${avatarUrl}`;

  useEffect(() => {
    const getDataUser = async () => {
      if (user) {
        const res = await getUserByIdAPI(user?._id);
        if (res.data) {
          form.setFieldsValue({
            _id: res.data._id,
            name: res.data.name,
            phone: res.data.phone,
            email: res.data.email,
            qualification: res.data?.qualification || '',
            specialization: res.data?.qualification || '',
          });

          setValueGender(res.data.gender);
        }
      }
    };

    getDataUser();
  }, [user]);

  const handleUploadFile = async (options: RcCustomRequestOptions) => {
    const { onSuccess } = options;
    const file = options.file as UploadFile;
    const res = await updateFileAPI(file, 'avatar');

    if (res && res.data) {
      const uploadedFile: any = {
        uid: file.uid,
        name: (res as any).data?.fileName,
        status: 'done',
        url: `${import.meta.env.VITE_BACKEND_URL}/images/avatar/${(res as any).data?.fileName}`,
      };
      setAvatarUrl(uploadedFile.name);

      if (onSuccess) {
        onSuccess('ok');
      }
    } else {
      message.error((res as any).message);
    }
  };

  const onFinish: FormProps<FieldType>['onFinish'] = async values => {
    const { _id, email, name, phone, qualification, specialization } = values;
    const gender = valueGender;
    const avatar = avatarUrl;
    setIsSubmit(true);
    const res = await updateUserAPI(
      _id,
      name,
      email,
      phone,
      gender,
      qualification,
      specialization,
      avatar
    );
    if (res.data) {
      setUser({
        ...user!,
        name,
        email,
        phone,
        qualification,
        specialization,
        avatar: avatarUrl,
      });

      message.success('Cập nhật người dùng thành công!');

      localStorage.removeItem('access_token');
      setModalUpdateInfo(false);
    } else {
      message.error('Cập nhật người dùng thất bại!');
    }
    setIsSubmit(false);
  };

  return (
    <>
      <Row>
        <Col span={12}>
          <Row>
            <Col span={24}>
              <Avatar size={180} src={<img src={urlAvatar} alt="avatar" />} shape="circle" />
            </Col>

            <Col style={{ margin: 16 }} span={24}>
              <Upload
                showUploadList={false}
                maxCount={1}
                multiple={false}
                customRequest={handleUploadFile}
              >
                <Button icon={<UploadOutlined />}>Upload</Button>
              </Upload>
            </Col>
          </Row>
        </Col>

        <Col span={12}>
          <Form form={form} onFinish={onFinish} autoComplete="off">
            <Form.Item<FieldType> label="ID" name="_id" hidden>
              <Input disabled />
            </Form.Item>

            <Form.Item<FieldType>
              label="Email"
              name="email"
              layout="vertical"
              style={{ marginBottom: 50 }}
            >
              <Input disabled />
            </Form.Item>

            <Form.Item<FieldType>
              label="Tên tài khoản"
              name="name"
              layout="vertical"
              style={{ marginBottom: 50 }}
            >
              <Input />
            </Form.Item>

            <Form.Item<FieldType>
              label="Số điện thoại"
              name="phone"
              layout="vertical"
              style={{ marginBottom: 50 }}
            >
              <Input />
            </Form.Item>

            {user?.role._id == TEACHER_ROLE_ID ? (
              <>
                {' '}
                <Form.Item<FieldType>
                  label="Chứng chỉ"
                  name="qualification"
                  layout="vertical"
                  style={{ marginBottom: 50 }}
                >
                  <Input />
                </Form.Item>
                <Form.Item<FieldType>
                  label="Chuyên môn"
                  name="specialization"
                  layout="vertical"
                  style={{ marginBottom: 50 }}
                >
                  <Input />
                </Form.Item>
              </>
            ) : (
              ''
            )}
          </Form>

          <Button onClick={() => form.submit()}>Cập nhật</Button>
        </Col>
      </Row>
    </>
  );
};

export default UserInfo;
