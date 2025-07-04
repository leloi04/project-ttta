import { deleteCurriculumAPI, deleteUserAPI, getCurriculumAPI, getUserAPI } from '@/services/api';
import { DeleteOutlined, EditOutlined, EllipsisOutlined, PlusOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { message, Button, Dropdown, Popconfirm, Space } from 'antd';
import { CSVLink } from 'react-csv';
import { useRef, useState } from 'react';
import { dateRangeValid } from '@/services/helper';
import CreateCurriculum from '@/components/admin/curriculum/create.curriculum';
import ViewDetailCurriculum from '@/components/admin/curriculum/detail.curriculum';
import UpdateCurriculum from '@/components/admin/curriculum/update.curriculum';

// export const waitTimePromise = async (time: number = 100) => {
//   return new Promise(resolve => {
//     setTimeout(() => {
//       resolve(true);
//     }, time);
//   });
// };

// export const waitTime = async (time: number = 100) => {
//   await waitTimePromise(time);
// };

const ManageCurriculumPage = () => {
  const [openViewDetail, setOpenViewDetail] = useState<boolean>(false);
  const [viewDataDetail, setViewDataDetail] = useState<ICurriculum | null>(null);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [openModalImportFile, setOpenModalImportFile] = useState<boolean>(false);
  const [openModalUpdate, setOpenModalUpdate] = useState<boolean>(false);
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false);

  type TSearch = {
    name: string;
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

  const [dataTable, setDataTable] = useState<ICurriculum[]>([]);
  const [dataCurriculum, setDataCurriculum] = useState<ICurriculum | null>(null);
  const [idCurriculum, setIdCurriculum] = useState<string | null>(null);

  const confirmDelete = async () => {
    await deleteCurriculumAPI(idCurriculum!);
    message.success('Xóa thành công curriculum!');
    refreshTable();
  };

  const columns: ProColumns<ICurriculum>[] = [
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
            setOpenViewDetail(true);
            setViewDataDetail(entity);
            console.log(entity);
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
              setDataCurriculum(entity);
            }}
          />
          <Popconfirm
            placement="leftTop"
            title="Xóa curriculum!"
            description="Bạn có chắc là muốn xóa giáo trình này không?"
            onConfirm={confirmDelete}
            onCancel={() => setOpenModalDelete(false)} // This can be removed or used for something specific
            okText="Xóa"
            cancelText="Hủy"
          >
            <DeleteOutlined
              style={{ cursor: 'pointer' }}
              onClick={() => {
                setOpenModalDelete(true); // This state isn't directly used by Popconfirm
                setIdCurriculum(entity._id);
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
      <ProTable<ICurriculum, TSearch>
        columns={columns}
        actionRef={actionRef}
        cardBordered
        request={async (params, sort) => {
          let query = '';

          if (params) {
            query += `current=${params.current}&pageSize=${params.pageSize}`;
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

          const res = await getCurriculumAPI(query);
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
        headerTitle="Table Curriculums"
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

      <CreateCurriculum
        openModal={openModal}
        setOpenModal={setOpenModal}
        refreshTable={refreshTable}
      />

      <ViewDetailCurriculum
        openViewDetail={openViewDetail}
        setOpenViewDetail={setOpenViewDetail}
        viewDataDetail={viewDataDetail}
        setViewDataDetail={setViewDataDetail}
      />

      <UpdateCurriculum
        openModalUpdate={openModalUpdate}
        setOpenModalUpdate={setOpenModalUpdate}
        refreshTable={refreshTable}
        dataCurriculum={dataCurriculum}
        setDataCurriculum={setDataCurriculum}
      />
    </>
  );
};

export default ManageCurriculumPage;
