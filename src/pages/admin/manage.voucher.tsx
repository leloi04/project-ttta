import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { message, Button, Popconfirm, Space, Tag } from 'antd';
import { CSVLink } from 'react-csv';
import { useEffect, useRef, useState } from 'react';
import { dateRangeValid, FORMAT_DATE } from '@/services/helper';
import {
  deleteClassScheduleAPI,
  deleteVoucherAPI,
  getClassAPI,
  getClassScheduleAPI,
  getVoucherAPI,
} from '@/services/api';
import CreateClassSchedule from '@/components/admin/schedule/create.schedule';
import UpdateClassSchedule from '@/components/admin/schedule/update.schedule';
import ViewDetailClassSchedule from '@/components/admin/schedule/detail.schedule';
import dayjs from 'dayjs';
import CreateVoucher from '@/components/admin/voucher/create.voucher';
import ViewDetailVoucher from '@/components/admin/voucher/detail.voucher';
import UpdateVoucher from '@/components/admin/voucher/update.voucher';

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

const ManageVoucherPage = () => {
  const [openViewDetail, setOpenViewDetail] = useState<boolean>(false);
  const [viewDataDetail, setViewDataDetail] = useState<IVoucher | null>(null);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [openModalUpdate, setOpenModalUpdate] = useState<boolean>(false);
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false);
  const [dataTable, setDataTable] = useState<IVoucher[]>([]);
  const [dataVoucher, setDataVoucher] = useState<IVoucher | null>(null);
  const [idVoucher, setIdVoucher] = useState<string | null>(null);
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
    await deleteVoucherAPI(idVoucher!);
    message.success('Xóa thành công voucher!');
    refreshTable();
  };

  const columns: ProColumns<IVoucher>[] = [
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
        return <>{entity.code}</>;
      },
    },
    {
      title: 'Description',
      dataIndex: 'description',
      hideInSearch: true,
    },
    {
      title: 'Value',
      dataIndex: 'value',
      hideInSearch: true,
    },
    {
      title: 'Type discount',
      hideInSearch: true,
      render: (_, entity) => (
        <Tag bordered={false} color="purple">
          {entity.type}
        </Tag>
      ),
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
      title: 'Thời gian bắt đầu',
      hideInSearch: true,
      render: (_, entity) => (
        <div>
          <Tag style={{ padding: '0 16px' }} color="gold">
            {dayjs(entity.validFrom).format(FORMAT_DATE)}
          </Tag>
        </div>
      ),
    },
    {
      title: 'Thời gian kết thúc',
      hideInSearch: true,
      render: (_, entity) => (
        <div>
          <Tag style={{ padding: '0 16px' }} color="gold">
            {dayjs(entity.validUntil).format(FORMAT_DATE)}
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
      <ProTable<IVoucher, TSearch>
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

          const res = await getVoucherAPI(query);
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
        headerTitle="Table Voucher"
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

      <CreateVoucher
        openModal={openModal}
        setOpenModal={setOpenModal}
        refreshTable={refreshTable}
      />

      <ViewDetailVoucher
        openViewDetail={openViewDetail}
        setOpenViewDetail={setOpenViewDetail}
        viewDataDetail={viewDataDetail}
        setViewDataDetail={setViewDataDetail}
      />

      <UpdateVoucher
        openModalUpdate={openModalUpdate}
        setOpenModalUpdate={setOpenModalUpdate}
        refreshTable={refreshTable}
        dataVoucher={dataVoucher}
        setDataVoucher={setDataVoucher}
      />
    </>
  );
};

export default ManageVoucherPage;
