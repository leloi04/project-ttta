import React, { useState } from 'react';
import { Button, Divider, Drawer } from 'antd';
import dayjs from 'dayjs';

interface IProps {
  isView: boolean;
  setIsView: (v: boolean) => void;
  viewDataDetail: any[] | undefined;
  setViewDataDetail: (v: any[] | undefined) => void;
}

const ViewAbsent = (prop: IProps) => {
  const { isView, setIsView, setViewDataDetail, viewDataDetail } = prop;

  const showDrawer = () => {
    setIsView(true);
  };

  const onClose = () => {
    setIsView(false);
  };

  return (
    <>
      <Button type="primary" onClick={showDrawer}>
        Open
      </Button>
      <Drawer
        title="Chi tiết buổi nghỉ"
        closable={{ 'aria-label': 'Close Button' }}
        onClose={onClose}
        open={isView}
      >
        {viewDataDetail?.map(item => {
          return (
            <div>
              Thông tin:
              <ul>
                <li>Ngày nghỉ: {dayjs(item.date).format('YYYY-MM-DD')}</li>
                <li>Lý do: {item.reason}</li>
              </ul>
              <Divider />
            </div>
          );
        })}
      </Drawer>
    </>
  );
};

export default ViewAbsent;
