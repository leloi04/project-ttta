import { createCurriculumAPI, updateFileAPI } from '@/services/api';
import { InboxOutlined } from '@ant-design/icons';
import { App, Divider, Form, Input, Modal, Upload, type FormProps, type UploadProps } from 'antd';
import { useState } from 'react';

interface IProps {
  openModal: boolean;
  setOpenModal: (v: boolean) => void;
  refreshTable: () => void;
}

type FieldType = {
  _id: string;
  name: string;
  description: string;
  fileUrl: string;
};

const CreateCurriculum = (props: IProps) => {
  const { openModal, refreshTable, setOpenModal } = props;
  const [isSubmit, setIsSubmit] = useState<boolean>(false);
  const [fileNameCurriculum, setFileNameCurriculum] = useState<string>('');
  const { message } = App.useApp();
  const [form] = Form.useForm();

  const { Dragger } = Upload;

  const propsUpload: UploadProps = {
    name: 'file',
    maxCount: 1,
    multiple: false,
    customRequest: async ({ file, onSuccess, onError }) => {
      try {
        const res = await updateFileAPI(file, 'curriculum'); // Gọi API của bạn
        onSuccess?.(res.data);
      } catch (err) {
        onError?.(err as any);
      }
    },
    onChange(info) {
      const { status } = info.file;
      if (status !== 'uploading') {
        console.log(info.file);
      }
      if (status === 'done') {
        setFileNameCurriculum(info.file.response.fileName);
        message.success(`${info.file.name} file uploaded successfully.`);
      } else if (status === 'error') {
        message.error(`${info.file.name} file upload failed.`);
      }
    },
    onDrop(e) {
      // console.log('Dropped files', e.dataTransfer.files);
    },
  };

  const handleCancel = () => {
    setOpenModal(false);
    form.resetFields();
  };

  const onFinish: FormProps<FieldType>['onFinish'] = async values => {
    const { description, name } = values;
    const fileUrl = fileNameCurriculum;
    setIsSubmit(true);
    const res = await createCurriculumAPI(name, description, fileUrl);
    if (res.data) {
      message.success('Tạo mới giáo trình thành công!');
      form.resetFields();
      setOpenModal(false);
      refreshTable();
    } else {
      message.error((res as any).message);
    }
    setIsSubmit(false);
  };

  return (
    <>
      <Modal
        open={openModal}
        onOk={() => {
          form.submit();
        }}
        onCancel={handleCancel}
        confirmLoading={isSubmit}
        style={{ width: '110%' }}
      >
        <div className="heading">
          <h2 className="text text-large">Tạo mới một giáo trình</h2>
          <Divider />
        </div>
        <Form form={form} name="register-form" onFinish={onFinish} autoComplete="off">
          <Form.Item<FieldType>
            label="CurriculumName"
            name="name"
            rules={[{ required: true, message: 'Please input name curriculum!' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item<FieldType>
            label="Description"
            name="description"
            rules={[{ required: true, message: "Please input curriculum's description!" }]}
          >
            <Input.TextArea />
          </Form.Item>

          <Form.Item<FieldType>
            name="fileUrl"
            rules={[{ required: true, message: "Please input curriculum's description!" }]}
          >
            <Dragger {...propsUpload}>
              <p className="ant-upload-drag-icon">
                <InboxOutlined />
              </p>
              <p className="ant-upload-text">
                Click or drag file of curriculum to this area to upload
              </p>
              <p className="ant-upload-hint">
                Support for a single or bulk upload. Strictly prohibited from uploading company data
                or other banned files.
              </p>
            </Dragger>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default CreateCurriculum;
