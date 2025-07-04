import { FORMAT_DATE } from '@/services/helper';
import { ArrowLeftOutlined } from '@ant-design/icons';
import {
  Avatar,
  Col,
  Divider,
  Drawer,
  List,
  Row,
  Descriptions,
  type DescriptionsProps,
  Upload,
  Image,
  type GetProp,
  type UploadProps,
  type UploadFile,
} from 'antd';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

interface IProps {
  openViewDetail: boolean;
  setOpenViewDetail: (v: boolean) => void;
  viewDataDetail: IClass | null;
  setViewDataDetail: (v: IClass | null) => void;
}

type FileType = Parameters<GetProp<UploadProps, 'beforeUpload'>>[0];

const getBase64 = (file: FileType): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });

const ViewDetailClass = (props: IProps) => {
  const { openViewDetail, setOpenViewDetail, setViewDataDetail, viewDataDetail } = props;
  const items: DescriptionsProps['items'] = [
    {
      label: 'ClassName',
      children: viewDataDetail?.name,
    },
    {
      label: 'ID',
      span: 'filled',
      children: viewDataDetail?._id,
    },
    {
      label: 'CodeClass',
      children: viewDataDetail?.code,
    },
    {
      label: 'TotalStudent',
      span: 'filled',
      children: viewDataDetail?.totalStudent,
    },
    {
      label: 'Description',
      span: 'filled',
      children: viewDataDetail?.description,
    },
    {
      label: 'Course',
      children: viewDataDetail?.courseId ? viewDataDetail?.courseId.name : 'Chưa có',
    },
    {
      label: 'Status Class',
      span: 'filled',
      children: viewDataDetail?.isOpen ? 'Active' : 'Closed',
    },
    {
      label: 'Curriculum',
      children: viewDataDetail?.curriculumId ? viewDataDetail?.curriculumId?.name : 'Chưa có',
    },
    {
      label: 'Method Study',
      span: 'filled',
      children: viewDataDetail?.studyMethod,
    },
    {
      label: 'Created At',
      children: dayjs(viewDataDetail?.createdAt).format(FORMAT_DATE),
    },
    {
      label: 'Year',
      span: 'filled',
      children: viewDataDetail?.year,
    },
  ];

  const onClose = () => {
    setOpenViewDetail(false);
    setViewDataDetail(null);
  };

  return (
    <>
      <Drawer
        width={640}
        placement="right"
        closable={false}
        onClose={onClose}
        open={openViewDetail}
      >
        <ArrowLeftOutlined
          onClick={() => {
            onClose();
          }}
          style={{ marginBottom: 8, padding: '8px 12px 8px 0' }}
        />
        <Descriptions bordered title="Class Info" items={items} />
      </Drawer>
    </>
  );
};

export default ViewDetailClass;
