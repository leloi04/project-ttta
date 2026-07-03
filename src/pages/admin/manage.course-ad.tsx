import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { message, Button, Popconfirm, Space, Tag } from 'antd';
import { CSVLink } from 'react-csv';
import { useEffect, useRef, useState } from 'react';
import { dateRangeValid, FORMAT_DATE } from '@/services/helper';
import { deleteVoucherAPI, getCourseAdAPI, getPaymentAPI } from '@/services/api';
import dayjs from 'dayjs';
import CreateCourseAd from '@/components/admin/course-ad/create.course-ad';
import ViewDetailCourseAd from '@/components/admin/course-ad/detail.course-ad';
import UpdateCourseAd from '@/components/admin/course-ad/update.course-ad';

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

const ManageCourseAdPage = () => {
  const [openViewDetail, setOpenViewDetail] = useState<boolean>(false);
  const [viewDataDetail, setViewDataDetail] = useState<ICourseAd | null>(null);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [openModalUpdate, setOpenModalUpdate] = useState<boolean>(false);
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false);
  const [dataTable, setDataTable] = useState<ICourseAd[]>([]);
  const [dataVoucher, setDataVoucher] = useState<ICourseAd | null>(null);
  const [idVoucher, setIdVoucher] = useState<string | null>(null);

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
    await deleteVoucherAPI(idVoucher!);
    message.success('Xóa thành công voucher!');
    refreshTable();
  };

  const columns: ProColumns<ICourseAd>[] = [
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
      title: 'Title',
      hideInSearch: true,
      dataIndex: 'title',
    },
    {
      title: 'description',
      render(dom, entity, index, action, schema) {
        return <>{entity.description}</>;
      },
      hideInSearch: true,
    },
    {
      title: 'Type',
      render(dom, entity, index, action, schema) {
        return <>{entity.type}</>;
      },
      hideInSearch: true,
    },
    {
      title: 'isActive',
      hideInSearch: true,
      render: (_, entity) =>
        entity.isActive == true ? (
          <div>
            <Tag color="success">Active</Tag>
          </div>
        ) : (
          <div>
            <Tag color="error">Closed</Tag>
          </div>
        ),
    },
    {
      title: 'Created At',
      hideInSearch: true,
      render: (_, entity) => <div>{dayjs(entity.createdAt).format(FORMAT_DATE)}</div>,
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
              setDataVoucher(entity);
            }}
          />
          <Popconfirm
            placement="leftTop"
            title="Xóa voucher!"
            description="Bạn có chắc là muốn xóa voucher này không?"
            onConfirm={confirmDelete}
            onCancel={() => setOpenModalDelete(false)}
            okText="Xóa"
            cancelText="Hủy"
          >
            <DeleteOutlined
              title="Xóa Voucher"
              style={{ cursor: 'pointer', padding: '0 4px' }}
              onClick={() => {
                setOpenModalDelete(true);
                setIdVoucher(entity._id);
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
      <ProTable<ICourseAd, TSearch>
        columns={columns}
        actionRef={actionRef}
        cardBordered
        request={async (params, sort) => {
          let query = '';
          if (params) {
            query += `current=${params.current}&pageSize=${params.pageSize}`;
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

          const res = await getCourseAdAPI(query);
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
        headerTitle="Table Slider and Popup"
        toolBarRender={() => [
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

      <CreateCourseAd
        openModal={openModal}
        setOpenModal={setOpenModal}
        refreshTable={refreshTable}
      />

      <ViewDetailCourseAd
        openViewDetail={openViewDetail}
        setOpenViewDetail={setOpenViewDetail}
        viewDataDetail={viewDataDetail}
        setViewDataDetail={setViewDataDetail}
      />

      <UpdateCourseAd
        openModalUpdate={openModalUpdate}
        setOpenModalUpdate={setOpenModalUpdate}
        refreshTable={refreshTable}
        dataVoucher={dataVoucher}
        setDataVoucher={setDataVoucher}
      />
    </>
  );
};

export default ManageCourseAdPage;
