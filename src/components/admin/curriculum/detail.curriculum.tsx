import { FORMAT_DATE } from '@/services/helper';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { Drawer, Descriptions, type DescriptionsProps } from 'antd';
import dayjs from 'dayjs';

interface IProps {
  openViewDetail: boolean;
  setOpenViewDetail: (v: boolean) => void;
  viewDataDetail: ICurriculum | null;
  setViewDataDetail: (v: ICurriculum | null) => void;
}

const ViewDetailCurriculum = (props: IProps) => {
  const { openViewDetail, setOpenViewDetail, setViewDataDetail, viewDataDetail } = props;
  const items: DescriptionsProps['items'] = [
    {
      label: 'ClassName',
      children: viewDataDetail?.name,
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
      span: 'filled',
      label: 'Name file curriculum',
      children: viewDataDetail?.fileUrl,
    },
    {
      label: 'Created At',
      children: dayjs(viewDataDetail?.createdAt).format(FORMAT_DATE),
    },
    {
      label: 'Updated At',
      span: 'filled',
      children: dayjs(viewDataDetail?.updatedAt).format(FORMAT_DATE),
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
        <Descriptions bordered title="Class Info" items={items} />
      </Drawer>
    </>
  );
};

export default ViewDetailCurriculum;
