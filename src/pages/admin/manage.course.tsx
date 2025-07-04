import { deleteCourseAPI, deleteUserAPI, getCoursesAPI, getUserAPI } from '@/services/api';
import { DeleteOutlined, EditOutlined, EllipsisOutlined, PlusOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { message, Button, Dropdown, Popconfirm, Space, Tag } from 'antd';
import { CSVLink } from 'react-csv';
import { useRef, useState } from 'react';
import { dateRangeValid } from '@/services/helper';
import CreateCourse from '@/components/admin/course/create.course';
import ViewDetailCourse from '@/components/admin/course/detail.course';
import UpdateCourse from '@/components/admin/course/update.course';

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

const ManageCoursePage = () => {
  const [openViewDetail, setOpenViewDetail] = useState<boolean>(false);
  const [viewDataDetail, setViewDataDetail] = useState<ICourseModal | null>(null);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [openModalUpdate, setOpenModalUpdate] = useState<boolean>(false);
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false);

  type TSearch = {
    name: string;
    email: string;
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

  const [dataTable, setDataTable] = useState<ICourseModal[]>([]);
  const [dataCourse, setDataCourse] = useState<ICourseModal | null>(null);
  const [idCourse, setIdCourse] = useState<string | null>(null);

  const confirmDelete = async () => {
    await deleteCourseAPI(idCourse!);
    message.success('Xóa thành công khóa học!');
    refreshTable();
  };

  const columns: ProColumns<ICourseModal>[] = [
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
    },
    {
      title: 'Teacher',
      hideInSearch: true,
      render: (_, entity) => <span>{entity.teacher.name}</span>,
    },
    {
      title: 'PricePerSession',
      dataIndex: 'pricePerSession',
    },
    {
      title: 'Mode Open',
      hideInSearch: true,
      render: (_, entity) => <Tag color="success">{entity.openMode}</Tag>,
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
            style={{ cursor: 'pointer' }}
            onClick={() => {
              setOpenModalUpdate(true);
              setDataCourse(entity);
            }}
          />
          <Popconfirm
            placement="leftTop"
            title="Xóa khóa học!"
            description="Bạn có chắc là muốn xóa khóa học này không?"
            onConfirm={confirmDelete}
            onCancel={() => setOpenModalDelete(false)}
            okText="Xóa"
            cancelText="Hủy"
          >
            <DeleteOutlined
              style={{ cursor: 'pointer' }}
              onClick={() => {
                setOpenModalDelete(true);
                setIdCourse(entity._id);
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
      <ProTable<ICourseModal, TSearch>
        columns={columns}
        actionRef={actionRef}
        cardBordered
        request={async (params, sort) => {
          let query = '';

          if (params) {
            query += `current=${params.current}&pageSize=${params.pageSize}&populate=registeredBy.userId,teacher&fields=registeredBy.userId.name,teacher.name`;
            if (params.email) query += `&email=/${params.email}/i`;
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

          const res = await getCoursesAPI(query);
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
        headerTitle="Table Courses"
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

      <CreateCourse openModal={openModal} setOpenModal={setOpenModal} refreshTable={refreshTable} />

      <ViewDetailCourse
        openViewDetail={openViewDetail}
        setOpenViewDetail={setOpenViewDetail}
        viewDataDetail={viewDataDetail}
        setViewDataDetail={setViewDataDetail}
      />

      <UpdateCourse
        openModalUpdate={openModalUpdate}
        setOpenModalUpdate={setOpenModalUpdate}
        refreshTable={refreshTable}
        dataCourse={dataCourse}
        setDataCourse={setDataCourse}
      />
    </>
  );
};

export default ManageCoursePage;
