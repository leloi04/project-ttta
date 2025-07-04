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
  viewDataDetail: ISchedule | null;
  setViewDataDetail: (v: ISchedule | null) => void;
}

const ViewDetailClassSchedule = (props: IProps) => {
  const { openViewDetail, setOpenViewDetail, setViewDataDetail, viewDataDetail } = props;
  const items: DescriptionsProps['items'] = [
    {
      label: 'Name Class',
      children: viewDataDetail?.classId.name,
    },
    {
      label: 'ID',
      span: 'filled',
      children: viewDataDetail?._id,
    },
    {
      label: 'Date',
      children: dayjs(viewDataDetail?.date).format(FORMAT_DATE),
    },
    {
      label: 'Status',
      span: 'filled',
      children: viewDataDetail?.isCanceled ? 'Nghỉ' : 'Không nghỉ',
    },
    {
      label: 'Time Start',
      children: viewDataDetail?.startTime,
    },
    {
      label: 'Time End',
      span: 'filled',
      children: viewDataDetail?.endTime,
    },
    {
      label: 'Method Study',
      span: 'filled',
      children: viewDataDetail?.studyMethod,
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
        <Descriptions bordered title="Class Schedule Info" items={items} />
      </Drawer>
    </>
  );
};

export default ViewDetailClassSchedule;
