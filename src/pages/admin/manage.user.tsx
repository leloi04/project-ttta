import { deleteUserAPI, getUserAPI } from '@/services/api';
import { DeleteOutlined, EditOutlined, EllipsisOutlined, PlusOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { message, Button, Dropdown, Popconfirm, Space } from 'antd';
import { CSVLink } from 'react-csv';
import { useRef, useState } from 'react';
import { dateRangeValid } from '@/services/helper';
import CreateUser from '@/components/admin/user/create.user';
import ViewDataModal from '@/components/admin/user/detail.user';
import UpdateUser from '@/components/admin/user/update.user';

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

const ManageUserPage = () => {
  const [openViewDetail, setOpenViewDetail] = useState<boolean>(false);
  const [viewDataDetail, setViewDataDetail] = useState<IUserModal | null>(null);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [openModalImportFile, setOpenModalImportFile] = useState<boolean>(false);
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

  const [dataTable, setDataTable] = useState<IUserModal[]>([]);
  const [dataUser, setDataUser] = useState<IUserModal | null>(null);
  const [idUser, setIdUser] = useState<string | null>(null);

  const confirmDelete = async () => {
    await deleteUserAPI(idUser!);
    message.success('Xóa thành công user!');
    refreshTable();
  };

  const columns: ProColumns<IUserModal>[] = [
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
      title: 'Email',
      dataIndex: 'email',
      copyable: true,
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
              setDataUser(entity);
            }}
          />
          <Popconfirm
            placement="leftTop"
            title="Xóa user!"
            description="Bạn có chắc là muốn xóa người này không?"
            onConfirm={confirmDelete}
            onCancel={() => setOpenModalDelete(false)} // This can be removed or used for something specific
            okText="Xóa"
            cancelText="Hủy"
          >
            <DeleteOutlined
              style={{ cursor: 'pointer' }}
              onClick={() => {
                setOpenModalDelete(true); // This state isn't directly used by Popconfirm
                setIdUser(entity._id);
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
      <ProTable<IUserModal, TSearch>
        columns={columns}
        actionRef={actionRef}
        cardBordered
        request={async (params, sort) => {
          let query = '';

          if (params) {
            query += `current=${params.current}&pageSize=${params.pageSize}`;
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

          const res = await getUserAPI(query);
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
        headerTitle="Table User"
        toolBarRender={() => [
          <Button key="export" icon={<PlusOutlined />} type="primary">
            <CSVLink data={dataTable} filename="export-user.csv">
              Export File
            </CSVLink>
          </Button>,
          <Button
            key="import"
            icon={<PlusOutlined />}
            onClick={() => setOpenModalImportFile(true)}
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

      <CreateUser openModal={openModal} setOpenModal={setOpenModal} refreshTable={refreshTable} />

      <ViewDataModal
        openViewDetail={openViewDetail}
        setOpenViewDetail={setOpenViewDetail}
        viewDataDetail={viewDataDetail}
        setViewDataDetail={setViewDataDetail}
      />

      <UpdateUser
        openModalUpdate={openModalUpdate}
        setOpenModalUpdate={setOpenModalUpdate}
        refreshTable={refreshTable}
        dataUser={dataUser}
        setDataUser={setDataUser}
      />
    </>
  );
};

export default ManageUserPage;
