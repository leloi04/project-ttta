import {
  AppstoreAddOutlined,
  CalendarOutlined,
  DeleteOutlined,
  EditOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { message, Button, Popconfirm, Space, Tag } from 'antd';
import { CSVLink } from 'react-csv';
import { useEffect, useRef, useState } from 'react';
import { dateRangeValid } from '@/services/helper';
import CreateCourse from '@/components/admin/course/create.course';
import ViewDetailCourse from '@/components/admin/course/detail.course';
import UpdateCourse from '@/components/admin/course/update.course';
import {
  deleteClassAPI,
  deleteClassScheduleAPI,
  getClassAPI,
  getClassScheduleAPI,
} from '@/services/api';
import CreateClass from '@/components/admin/class/create.class';
import ViewDetailClass from '@/components/admin/class/detail.class';
import UpdateClass from '@/components/admin/class/update.class';
import AssignClass from '@/components/admin/class/assign.class';
import { text } from '@fortawesome/fontawesome-svg-core';
import CreateClassSchedule from '@/components/admin/schedule/create.schedule';
import UpdateClassSchedule from '@/components/admin/schedule/update.schedule';
import ViewDetailClassSchedule from '@/components/admin/schedule/detail.schedule';

// export const waitTimePromise = async (time: number = 100) => {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve(true);
//     }, time);
//   });
// };

// export const waitTime = async (time: number = 100) => {
//   await waitTimePromise(time);
// };

const ManageSchedulePage = () => {
  const [openViewDetail, setOpenViewDetail] = useState<boolean>(false);
  const [viewDataDetail, setViewDataDetail] = useState<ISchedule | null>(null);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [openModalUpdate, setOpenModalUpdate] = useState<boolean>(false);
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false);
  const [dataTable, setDataTable] = useState<ISchedule[]>([]);
  const [dataClassSchedule, setDataClassSchedule] = useState<ISchedule | null>(null);
  const [idClassSchedule, setIdClassSchedule] = useState<string | null>(null);
  const [enumClass, setEnumClass] = useState<any>({});

  useEffect(() => {
    const fetchClassInfo = async () => {
      const res = await getClassAPI('');
      const enumClass = res.data.result.reduce((acc: any, item: any) => {
        acc[item._id] = {
          text: item.name,
          status: 'Default',
        };
        return acc;
      }, {});

      setEnumClass(enumClass);
    };

    fetchClassInfo();
  }, []);

  type TSearch = {
    idClass: string;
    createdAt: string;
    createdAtRange: string;
  };

  const actionRef = useRef<ActionType | null>(null);
  const [meta, setMeta] = useState({
    current: 1,
    pageSize: 5,
    pages: 0,
    total: 0,
  });

  const confirmDelete = async () => {
    await deleteClassScheduleAPI(idClassSchedule!);
    message.success('Xóa thành công lịch học!');
    refreshTable();
  };

  const columns: ProColumns<ISchedule>[] = [
    {
      dataIndex: 'index',
      valueType: 'indexBorder',
      width: 48,
    },
    {
      title: 'ID',
      hideInSearch: true,
      render: (_, entity) => (
        <a
          onClick={() => {
            console.log(entity);
            setOpenViewDetail(true);
            setViewDataDetail(entity);
          }}
        >
          {entity._id}
        </a>
      ),
    },
    {
      title: 'Name',
      hideInSearch: true,
      render(dom, entity, index, action, schema) {
        return <>{entity.classId.name}</>;
      },
    },
    {
      title: 'Ngày học',
      dataIndex: 'date',
      hideInSearch: true,
      valueType: 'date',
      sorter: true,
    },
    {
      title: 'StudyMethod',
      hideInSearch: true,
      render: (_, entity) => (
        <Tag bordered={false} color="purple">
          {entity.studyMethod}
        </Tag>
      ),
    },
    {
      title: 'Trạng thái hủy',
      hideInSearch: true,
      render: (_, entity) =>
        entity.isCanceled == true ? (
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Tag color="error">Nghỉ</Tag>
          </div>
        ) : (
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Tag color="success">Không nghỉ</Tag>
          </div>
        ),
    },
    {
      title: 'Chọn lớp',
      dataIndex: 'idClass',
      hideInTable: true,
      filters: true,
      onFilter: true,
      valueEnum: enumClass,
    },
    {
      title: 'Giờ bắt đầu',
      hideInSearch: true,
      render: (_, entity) => (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <Tag style={{ padding: '0 16px' }} color="gold">
            {entity.startTime}
          </Tag>
        </div>
      ),
    },
    {
      title: 'Giờ kết thúc',
      hideInSearch: true,
      render: (_, entity) => (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <Tag style={{ padding: '0 16px' }} color="gold">
            {entity.endTime}
          </Tag>
        </div>
      ),
    },
    {
      title: 'Created At',
      dataIndex: 'createdAtRange',
      valueType: 'dateRange',
      hideInTable: true,
    },
    {
      title: 'Action',
      hideInSearch: true,
      render: (_, entity) => (
        <Space style={{ color: 'brown' }}>
          <EditOutlined
            title="Sửa thông tin lớp học"
            style={{ cursor: 'pointer', padding: '0 4px' }}
            onClick={() => {
              setOpenModalUpdate(true);
              setDataClassSchedule(entity);
            }}
          />
          <Popconfirm
            placement="leftTop"
            title="Xóa Lớp học!"
            description="Bạn có chắc là muốn xóa lớp học này không?"
            onConfirm={confirmDelete}
            onCancel={() => setOpenModalDelete(false)}
            okText="Xóa"
            cancelText="Hủy"
          >
            <DeleteOutlined
              title="Xóa lớp học"
              style={{ cursor: 'pointer', padding: '0 4px' }}
              onClick={() => {
                setOpenModalDelete(true);
                setIdClassSchedule(entity._id);
                console.log(entity._id);
              }}
            />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const refreshTable = () => {
    actionRef.current?.reload();
  };

  return (
    <>
      <ProTable<ISchedule, TSearch>
        columns={columns}
        actionRef={actionRef}
        cardBordered
        request={async (params, sort) => {
          let query = '';
          if (params) {
            query += `current=${params.current}&pageSize=${params.pageSize}&populate=classId&fields=classId.name`;
            if (params.idClass) {
              query += `&classId=${params.idClass}`;
            }
          }

          const createDateRange = dateRangeValid(params.createdAtRange);
          if (createDateRange) {
            query += `&date>=${createDateRange[0]}&date<=${createDateRange[1]}`;
          }

          if (sort?.date) {
            query += `&sort=${sort.date === 'ascend' ? 'date' : '-date'}`;
          } else {
            query += `&sort=-date`;
          }

          const res = await getClassScheduleAPI(query);
          const result = res?.data?.result;

          if (res.data && res.data.meta) {
            setMeta(res.data.meta);
            setDataTable(result);
          } else {
            setMeta({ current: 1, pageSize: 5, pages: 0, total: 0 });
            setDataTable([]);
          }

          return {
            data: result,
            page: res.data?.meta?.current || 1,
            success: true,
            total: res.data?.meta?.total || 0,
          };
        }}
        rowKey="_id"
        pagination={{
          current: meta.current,
          pageSize: meta.pageSize,
          showSizeChanger: true,
          total: meta.total,
          showTotal: (total, range) => `${range[0]} - ${range[1]} trên ${total} items`,
        }}
        headerTitle="Table Class"
        toolBarRender={() => [
          <Button key="export" icon={<PlusOutlined />} type="primary">
            <CSVLink data={dataTable} filename="export-user.csv">
              Export File
            </CSVLink>
          </Button>,
          <Button
            key="import"
            icon={<PlusOutlined />}
            // onClick={() => setOpenModalImportFile(true)}
            type="primary"
          >
            Import File
          </Button>,
          <Button
            key="add"
            icon={<PlusOutlined />}
            onClick={() => setOpenModal(true)}
            type="primary"
          >
            Add New
          </Button>,
        ]}
      />

      <CreateClassSchedule
        openModal={openModal}
        setOpenModal={setOpenModal}
        refreshTable={refreshTable}
      />

      <ViewDetailClassSchedule
        openViewDetail={openViewDetail}
        setOpenViewDetail={setOpenViewDetail}
        viewDataDetail={viewDataDetail}
        setViewDataDetail={setViewDataDetail}
      />

      <UpdateClassSchedule
        openModalUpdate={openModalUpdate}
        setOpenModalUpdate={setOpenModalUpdate}
        refreshTable={refreshTable}
        dataClassSchedule={dataClassSchedule}
        setDataClassSchedule={setDataClassSchedule}
      />
    </>
  );
};

export default ManageSchedulePage;
