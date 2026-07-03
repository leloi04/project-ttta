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
  viewDataDetail: IVoucher | null;
  setViewDataDetail: (v: IVoucher | null) => void;
}

const ViewDetailCourseAd = (props: IProps) => {
  const { openViewDetail, setOpenViewDetail, setViewDataDetail, viewDataDetail } = props;
  const items: DescriptionsProps['items'] = [
    {
      label: 'Code',
      children: viewDataDetail?.code,
    },
    {
      label: 'ID',
      span: 'filled',
      children: viewDataDetail?._id,
    },
    {
      label: 'Description',
      span: 'filled',
      children: viewDataDetail?.description,
    },
    {
      label: 'Status',
      children: viewDataDetail?.isActive ? 'Active' : 'Closed',
    },
    {
      label: 'Max Usage',
      span: 'filled',
      children: viewDataDetail?.maxUsage,
    },
    {
      label: 'Time Start',
      children: dayjs(viewDataDetail?.validFrom).format(FORMAT_DATE),
    },
    {
      label: 'Time End',
      span: 'filled',
      children: dayjs(viewDataDetail?.validUntil).format(FORMAT_DATE),
    },
    {
      label: 'Type Discount',
      children: viewDataDetail?.type,
    },
    {
      label: 'Value',
      span: 'filled',
      children: viewDataDetail?.value,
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
        <Descriptions bordered title="Voucher Info" items={items} />
      </Drawer>
    </>
  );
};

export default ViewDetailCourseAd;
