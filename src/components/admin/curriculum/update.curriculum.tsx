import { updateCurriculumAPI, updateFileAPI } from '@/services/api';
import { InboxOutlined } from '@ant-design/icons';
import {
  App,
  Divider,
  Form,
  Input,
  Modal,
  Upload,
  type FormProps,
  type UploadFile,
  type UploadProps,
} from 'antd';
import { useEffect, useState } from 'react';

interface IProps {
  openModalUpdate: boolean;
  setOpenModalUpdate: (v: boolean) => void;
  refreshTable: () => void;
  setDataCurriculum: (v: ICurriculum | null) => void;
  dataCurriculum: ICurriculum | null;
}

type FieldType = {
  _id: string;
  name: string;
  description: string;
  fileUrl: string;
};

const UpdateCurriculum = (props: IProps) => {
  const { dataCurriculum, openModalUpdate, refreshTable, setDataCurriculum, setOpenModalUpdate } =
    props;
  const [isSubmit, setIsSubmit] = useState<boolean>(false);
  const [fileNameCurriculum, setFileNameCurriculum] = useState<string>('');
  const { message } = App.useApp();
  const [form] = Form.useForm();

  const [fileList, setFileList] = useState<UploadFile[]>([]);
  useEffect(() => {
    setFileList([
      {
        uid: '-1',
        name: dataCurriculum?.fileUrl[0]!,
        status: 'done',
        url: `${import.meta.env.VITE_BACKEND_URL}/images/curriculum/${dataCurriculum?.fileUrl[0]!}`,
      },
    ]);

    form.setFieldsValue({
      _id: dataCurriculum?._id,
      name: dataCurriculum?.name,
      description: dataCurriculum?.description,
    });

    setFileNameCurriculum(dataCurriculum?.fileUrl[0]!);
  }, [dataCurriculum]);

  useEffect(() => {
    if (!openModalUpdate) {
      form.resetFields();
    }
  }, [openModalUpdate]);

  const handleCancel = () => {
    form.resetFields();
    setDataCurriculum(null);
    setOpenModalUpdate(false);
  };

  const { Dragger } = Upload;

  const propsUpload: UploadProps = {
    name: 'file',
    fileList: fileList,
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
      let newFileList = [...info.fileList];
      newFileList = newFileList.map(file => {
        if (file.response && file.response.fileName) {
          file.name = file.response.fileName;
        }
        return file;
      });

      setFileList(newFileList);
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

  const onFinish: FormProps<FieldType>['onFinish'] = async values => {
    const { _id, description, name } = values;
    const fileUrl = fileNameCurriculum;
    const res = await updateCurriculumAPI(_id, name, description, fileUrl);
    if (res.data) {
      message.success('Cập nhật thông tin giáo trình thành công!');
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
          <h2 className="text text-large">Tạo mới một giáo trình</h2>
          <Divider />
        </div>
        <Form form={form} name="register-form" onFinish={onFinish} autoComplete="off">
          <Form.Item<FieldType> label="ID" name="_id" hidden>
            <Input disabled />
          </Form.Item>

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

          <Form.Item<FieldType> name="fileUrl">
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

export default UpdateCurriculum;
