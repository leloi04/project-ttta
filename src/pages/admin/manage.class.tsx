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
import { useRef, useState } from 'react';
import { dateRangeValid } from '@/services/helper';
import CreateCourse from '@/components/admin/course/create.course';
import ViewDetailCourse from '@/components/admin/course/detail.course';
import UpdateCourse from '@/components/admin/course/update.course';
import { deleteClassAPI, getClassAPI } from '@/services/api';
import CreateClass from '@/components/admin/class/create.class';
import ViewDetailClass from '@/components/admin/class/detail.class';
import UpdateClass from '@/components/admin/class/update.class';
import AssignClass from '@/components/admin/class/assign.class';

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

const ManageClassPage = () => {
  const [openViewDetail, setOpenViewDetail] = useState<boolean>(false);
  const [viewDataDetail, setViewDataDetail] = useState<IClass | null>(null);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [openModalUpdate, setOpenModalUpdate] = useState<boolean>(false);
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false);
  const [openModalAssign, setOpenModalAssign] = useState<boolean>(false);
  const [openModalSchedule, setOpenModalSchedule] = useState<boolean>(false);
  const [dataTable, setDataTable] = useState<IClass[]>([]);
  const [dataClass, setDataClass] = useState<IClass | null>(null);
  const [idClass, setIdClass] = useState<string | null>(null);

  type TSearch = {
    name: string;
    studyMethod: string;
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
    await deleteClassAPI(idClass!);
    message.success('Xóa thành công lớp học!');
    refreshTable();
  };

  const columns: ProColumns<IClass>[] = [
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
      dataIndex: 'name',
    },
    {
      title: 'Description',
      dataIndex: 'description',
      hideInSearch: true,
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
      title: 'Status',
      hideInSearch: true,
      render: (_, entity) =>
        entity.isOpen == true ? <Tag color="success">Active</Tag> : <Tag color="error">Closed</Tag>,
    },
    {
      title: 'Created At',
      dataIndex: 'createdAt',
      valueType: 'date',
      sorter: true,
      hideInSearch: true,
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
              setDataClass(entity);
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
                setIdClass(entity._id);
                console.log(entity._id);
              }}
            />
          </Popconfirm>
          <AppstoreAddOutlined
            style={{ cursor: 'pointer', padding: '0 4px' }}
            title="Thêm học sinh vào lớp học"
            onClick={() => {
              setOpenModalAssign(true);
              setDataClass(entity);
            }}
          />
          <CalendarOutlined
            style={{ cursor: 'pointer', padding: '0 4px' }}
            title="Tạo lịch học cho lớp học"
            onClick={() => {
              setOpenModalSchedule(true);
              setDataClass(entity);
            }}
          />
        </Space>
      ),
    },
  ];

  const refreshTable = () => {
    actionRef.current?.reload();
  };

  return (
    <>
      <ProTable<IClass, TSearch>
        columns={columns}
        actionRef={actionRef}
        cardBordered
        request={async (params, sort) => {
          let query = '';

          if (params) {
            query += `current=${params.current}&pageSize=${params.pageSize}&populate=courseId,curriculumId&fields=courseId.name,curriculumId.name`;
            if (params.name) query += `&name=/${params.name}/i`;
          }

          const createDateRange = dateRangeValid(params.createdAtRange);
          if (createDateRange) {
            query += `&createdAt>=${createDateRange[0]}&createdAt<=${createDateRange[1]}`;
          }

          if (sort?.createdAt) {
            query += `&sort=${sort.createdAt === 'ascend' ? 'createdAt' : '-createdAt'}`;
          } else {
            query += `&sort=-createdAt`;
          }

          const res = await getClassAPI(query);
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

      <CreateClass openModal={openModal} setOpenModal={setOpenModal} refreshTable={refreshTable} />

      <ViewDetailClass
        openViewDetail={openViewDetail}
        setOpenViewDetail={setOpenViewDetail}
        viewDataDetail={viewDataDetail}
        setViewDataDetail={setViewDataDetail}
      />

      <UpdateClass
        openModalUpdate={openModalUpdate}
        setOpenModalUpdate={setOpenModalUpdate}
        refreshTable={refreshTable}
        dataClass={dataClass}
        setDataClass={setDataClass}
      />

      <AssignClass
        dataClass={dataClass}
        setDataClass={setDataClass}
        openModalAssign={openModalAssign}
        setOpenModalAssign={setOpenModalAssign}
      />
    </>
  );
};

export default ManageClassPage;
