import React, { useEffect, useState } from 'react';
import { App, Divider, Form, Modal, Tabs, type TabsProps } from 'antd';
import AddAssignClass from './assign/add.assign';
import EditAssignClass from './assign/edit.assign';

interface IProp {
  openModalAssign: boolean;
  setOpenModalAssign: (v: boolean) => void;
  setDataClass: (v: IClass | null) => void;
  dataClass: IClass | null;
}

const AssignClass = (props: IProp) => {
  const { openModalAssign, setOpenModalAssign, dataClass, setDataClass } = props;
  const [form] = Form.useForm();

  const handleCancel = () => {
    setOpenModalAssign(false);
    form.resetFields();
  };

  const onChange = (key: string) => {
    console.log(key);
  };

  const items: TabsProps['items'] = [
    {
      key: '1',
      label: <div style={{ padding: '0 16px' }}>Thêm</div>,
      children: (
        <AddAssignClass
          dataClass={dataClass}
          setDataClass={setDataClass}
          openModalAssign={openModalAssign}
          setOpenModalAssign={setOpenModalAssign}
        />
      ),
    },
    {
      key: '2',
      label: <div style={{ padding: '0 16px' }}>Sửa</div>,
      children: (
        <EditAssignClass
          dataClass={dataClass}
          setDataClass={setDataClass}
          openModalAssign={openModalAssign}
          setOpenModalAssign={setOpenModalAssign}
        />
      ),
    },
  ];

  return (
    <>
      <Modal open={openModalAssign} footer="" onCancel={handleCancel} style={{ width: '110%' }}>
        <div className="heading">
          <h2 className="text text-large">Sắp xếp sinh viên vào lớp học</h2>
          <Tabs defaultActiveKey="1" items={items} onChange={onChange} />
        </div>
      </Modal>
    </>
  );
};

export default AssignClass;
