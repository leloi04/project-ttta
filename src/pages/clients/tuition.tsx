import { PARENT_ROLE_ID } from '@/components/context/app.constant';
import { useCurrentApp } from '@/components/context/app.context';
import {
  createPaymentAPI,
  getChildrenAPI,
  getLessonsOfMonthAPI,
  getTuitionUSerAPI,
  getVoucherAPI,
} from '@/services/api';
import {
  BookOutlined,
  DollarCircleOutlined,
  TagOutlined,
  InfoCircleOutlined,
} from '@ant-design/icons';
import {
  App,
  Button,
  Col,
  Input,
  InputNumber,
  Radio,
  Row,
  Space,
  type InputNumberProps,
  type RadioChangeEvent,
  Card,
  Divider,
  Empty,
  Badge,
  Select,
} from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { redirect, useNavigate } from 'react-router-dom';
import 'styles/tuition.scss';

const TuitionPage = () => {
  const { user, children } = useCurrentApp();
  const [dataTuition, setDataTuition] = useState<ITuition[]>([]);
  const [dataVoucher, setDataVoucher] = useState<IVoucher | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [dataItem, setDataItem] = useState<ITuition | null>(null);
  const [isExist, setIsExist] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [valueInput, setValueInput] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<number>(1);
  const [selectedMonthIndex, setSelectedMonthIndex] = useState<number>(0);
  const [customAmount, setCustomAmount] = useState<number>(0);
  const [idCourse, setIdCourse] = useState<string>('');
  const [appliedVoucherCode, setAppliedVoucherCode] = useState<string>('');
  const [lessonsOfMonth, setLessonsOfMonth] = useState<{ month: number; count: number }[]>([]);
  const [optionsOfMonth, setOptionsOfMonth] = useState<{ value: number; label: string }[]>([]);
  const [listChildren, setListChildren] = useState<{ value: string; label: string }[]>([]);
  const [idChildren, setIdChildren] = useState<string | undefined>(children[0]);
  const { message } = App.useApp();
  const nagivator = useNavigate();

  const formatCurrency = (amount: number | undefined | null) => {
    if (typeof amount !== 'number') return '0 VNĐ';
    return `${amount.toLocaleString('vi-VN')} VNĐ`;
  };

  const handleChange = (value: string) => {
    setIdChildren(value);
  };

  useEffect(() => {
    const fetchTuition = async () => {
      if (children) {
        const res = await getChildrenAPI(children);
        const listChildren = res.data.map(item => {
          return {
            value: item._id,
            label: item.name,
          };
        });
        setListChildren(listChildren);
      }
      const tuition = idChildren
        ? ((await getTuitionUSerAPI(idChildren)) as any)
        : ((await getTuitionUSerAPI()) as any);
      if (tuition?.data && tuition?.data.length > 0) {
        setIsExist(true);
        setDataTuition(tuition.data as any);
        const initialSelectedIndex = tuition.data.length > 0 ? 0 : null;
        setSelectedIndex(initialSelectedIndex);
        const initialDataItem = tuition.data.length > 0 ? tuition.data[0] : null;
        setDataItem(initialDataItem);
        if (initialDataItem) {
          setIdCourse(initialDataItem.courseId._id);
        }
      } else {
        setIsExist(false);
        setDataTuition([]);
        setSelectedIndex(null);
        setDataItem(null);
        setIdCourse('');
      }
    };

    fetchTuition();
  }, [idChildren]);

  useEffect(() => {
    const fetchData = async () => {
      setAppliedVoucherCode('');
      setDataVoucher(null);

      if (idCourse) {
        const res = await getLessonsOfMonthAPI(idCourse);
        if (res?.data && res?.data.length > 0) {
          const options = res.data.map((item: { month: number; count: number }, index: number) => {
            return {
              value: index,
              label: `Tháng ${item.month} (${item.count} buổi)`,
            };
          });
          setLessonsOfMonth(res?.data as any);
          setOptionsOfMonth(options);
          setSelectedMonthIndex(0);
        } else {
          setLessonsOfMonth([]);
          setOptionsOfMonth([]);
        }
      } else {
        setLessonsOfMonth([]);
        setOptionsOfMonth([]);
      }
    };

    fetchData();
  }, [idCourse]);

  useEffect(() => {
    if (dataVoucher) {
      setPaymentMethod(1);
    }
  }, [dataVoucher]);

  const onChangeVoucherInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValueInput(e.target.value);
  };

  const onChangeMonth = (e: RadioChangeEvent) => {
    setSelectedMonthIndex(e.target.value);
  };

  const onChangePaymentMethod = (e: RadioChangeEvent) => {
    setPaymentMethod(e.target.value);
    if (e.target.value !== 3) {
      setCustomAmount(0);
    }
    if (dataVoucher) {
      setAppliedVoucherCode('');
      setDataVoucher(null);
    }
  };

  const onChangeCustomAmount: InputNumberProps['onChange'] = value => {
    const numValue = Number(value);
    if (dataItem?.remaining !== undefined && numValue > dataItem.remaining) {
      message.error(
        `Số tiền ${formatCurrency(numValue)} đã vượt quá số tiền cần thanh toán (${formatCurrency(dataItem.remaining)})`
      );
      setCustomAmount(dataItem.remaining); // Đặt lại về số tiền còn lại
    } else {
      setCustomAmount(numValue);
    }
  };

  const applyVoucher = async () => {
    if (!valueInput) {
      message.warning('Vui lòng nhập mã voucher.');
      return;
    }
    const res = await getVoucherAPI('');
    if (res.data && res.data.result) {
      const foundVoucher = res.data.result.find((item: IVoucher) => item.code === valueInput);
      if (!foundVoucher) {
        message.error(
          `Không có mã voucher "${valueInput}" hoặc đã hết hạn. Vui lòng nhập mã khác!`
        );
        setDataVoucher(null);
        setAppliedVoucherCode('');
      } else {
        message.success(`Áp dụng mã voucher "${valueInput}" thành công!`);
        setDataVoucher(foundVoucher);
        setAppliedVoucherCode(valueInput);
      }
    } else {
      message.error('Không thể kiểm tra voucher lúc này.');
      setDataVoucher(null);
      setAppliedVoucherCode('');
    }
    setValueInput('');
  };

  let calculateTotalPrice = useMemo(() => {
    let price = 0;
    if (!dataItem) return 0;

    if (paymentMethod === 1) {
      // Thanh toán toàn bộ
      price = dataItem.remaining;
    } else if (paymentMethod === 2 && lessonsOfMonth[selectedMonthIndex]) {
      // Thanh toán theo tháng
      price = dataItem.courseId.pricePerSession * lessonsOfMonth[selectedMonthIndex].count;
    } else if (paymentMethod === 3) {
      // Nhập số tiền
      price = customAmount;
    }
    // Áp dụng voucher
    if (dataVoucher) {
      // if (dataVoucher.discountPercentage) {
      //   price = price * (1 - dataVoucher.discountPercentage / 100);
      // } else if (dataVoucher.discountAmount) {
      //   price = Math.max(0, price - dataVoucher.discountAmount); // Đảm bảo không âm
      // }
    }
    return price;
  }, [paymentMethod, dataItem, lessonsOfMonth, selectedMonthIndex, customAmount, dataVoucher]);

  const getFinalPrice = () => {
    if (!dataVoucher) {
      return calculateTotalPrice;
    } else {
      if (dataVoucher.type === 'PERCENT') {
        calculateTotalPrice = calculateTotalPrice - (calculateTotalPrice * dataVoucher.value) / 100;
        return calculateTotalPrice;
      } else {
        calculateTotalPrice = calculateTotalPrice - dataVoucher.value;
        return calculateTotalPrice;
      }
    }
  };

  const handleSubmit = async (amount: number, tuitionId: string, voucherId?: string) => {
    console.log({ tuitionId, amount, voucherId });
    setIsLoading(true);
    const res = await createPaymentAPI(tuitionId, amount, voucherId);
    setTimeout(() => {
      if (res.data) {
        message.success('Thanh toán thành công!');
      } else {
        message.error('Thanh toán thất bại!');
      }
      nagivator('/tuition');
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="tuition-page">
      <div className="container tuition-container">
        <h2 className="text-center mb-4 checkout-title">
          <BookOutlined />{' '}
          {user?.role._id == PARENT_ROLE_ID ? 'Thanh Toán Học Phí cho con ' : 'Thanh Toán Học Phí'}
          {user?.role._id == PARENT_ROLE_ID ? (
            <Select
              defaultValue={children[0]}
              style={{ width: 120 }}
              onChange={handleChange}
              options={listChildren}
            />
          ) : (
            ''
          )}
        </h2>

        <Row gutter={[24, 24]}>
          <Col xs={24} lg={16}>
            {' '}
            <Card className="tuition-table-card" bordered={false}>
              <h3 className="card-title">Các Khóa Học Cần Thanh Toán</h3>
              <div className="table-responsive">
                {' '}
                <table className="tuition-table">
                  <thead>
                    <tr className="item-table-header" style={{ backgroundColor: '#fff' }}>
                      <th className="col-course">Khóa học</th>
                      <th className="col-total-lesson">Tổng số buổi</th>
                      <th className="col-fee">Số tiền còn lại</th>
                      <th className="col-detail">Trạng thái</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dataTuition.length > 0 ? (
                      dataTuition.map((tuition, index) => (
                        <tr
                          key={tuition._id}
                          onClick={() => {
                            setSelectedIndex(index);
                            setDataItem(tuition);
                            setIdCourse(tuition.courseId._id);
                            setPaymentMethod(1);
                            setCustomAmount(0);
                            setAppliedVoucherCode('');
                            setDataVoucher(null);
                          }}
                          className={`item-table-row ${selectedIndex === index ? 'is-selected' : ''}`}
                        >
                          <td>
                            <div className="course-info">
                              <img
                                src={`${import.meta.env.VITE_BACKEND_URL}/images/courses/${tuition?.courseId?.thumbnail}`}
                                alt={tuition?.courseId?.name}
                              />
                              <span className="course-name">{tuition?.courseId?.name}</span>
                            </div>
                          </td>
                          <td>{tuition?.courseId?.totalSessions} buổi</td>
                          <td>{formatCurrency(tuition.remaining)}</td>
                          <td>
                            {tuition.remaining > 0 ? (
                              <Badge status="warning" text="Chưa thanh toán đủ" />
                            ) : (
                              <Badge status="success" text="Đã hoàn thành" />
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4}>
                          <Empty
                            image={Empty.PRESENTED_IMAGE_SIMPLE}
                            description="Bạn chưa có học phí nào cần thanh toán."
                          />
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </Card>
          </Col>
          {/* Right Column: Payment Details Card */}
          <Col xs={24} lg={8}>
            {isExist && dataItem ? (
              <Card className="tuition-payment-card" bordered={false}>
                <h3 className="card-title">
                  <DollarCircleOutlined /> Chi Tiết Thanh Toán
                </h3>
                <Divider />

                <div className="payment-summary">
                  <p>
                    <strong>Khóa học:</strong> <span>{dataItem.courseId.name}</span>
                  </p>
                  <p>
                    <strong>Số tiền cần thanh toán:</strong>{' '}
                    <span className="highlight-text">{formatCurrency(dataItem.remaining)}</span>
                  </p>
                </div>

                <Divider />

                <div className="payment-options">
                  <h4>
                    <InfoCircleOutlined /> Lựa chọn phương thức thanh toán
                  </h4>
                  <Radio.Group
                    onChange={onChangePaymentMethod}
                    value={paymentMethod}
                    className="payment-radio-group"
                  >
                    <Space direction="vertical">
                      <Radio value={1}>Thanh toán toàn bộ học phí</Radio>
                      {dataVoucher ? (
                        ''
                      ) : (
                        <>
                          {lessonsOfMonth.length > 0 && (
                            <Radio value={2}>
                              Thanh toán theo từng tháng
                              {paymentMethod === 2 && (
                                <Radio.Group
                                  onChange={onChangeMonth}
                                  value={selectedMonthIndex}
                                  className="month-radio-group"
                                >
                                  <Space direction="vertical">
                                    {optionsOfMonth.map(option => (
                                      <Radio key={option.value} value={option.value}>
                                        {option.label}
                                      </Radio>
                                    ))}
                                  </Space>
                                </Radio.Group>
                              )}
                            </Radio>
                          )}
                          <Radio value={3}>
                            Nhập số tiền thanh toán trước
                            {paymentMethod === 3 && (
                              <InputNumber
                                onChange={onChangeCustomAmount}
                                value={customAmount}
                                min={0}
                                max={dataItem.remaining}
                                controls={false}
                                addonAfter="VNĐ"
                                formatter={value => {
                                  const numeric = value?.toString().replace(/\D/g, '');
                                  if (!numeric) return '';
                                  const formatted = Number(numeric).toLocaleString('vi-VN');
                                  return formatted;
                                }}
                                parser={value => Number(value?.replace(/\D/g, ''))}
                                className="custom-amount-input"
                              />
                            )}
                          </Radio>
                        </>
                      )}
                    </Space>
                  </Radio.Group>
                </div>

                <Divider />

                <div className="voucher-section">
                  <h4>
                    <TagOutlined /> Mã Voucher
                  </h4>
                  <Space.Compact style={{ width: '100%' }}>
                    <Input
                      value={valueInput}
                      onChange={onChangeVoucherInput}
                      placeholder="Nhập mã voucher"
                    />
                    <Button type="primary" onClick={applyVoucher} disabled={!valueInput}>
                      Áp dụng
                    </Button>
                  </Space.Compact>
                  {appliedVoucherCode && (
                    <p className="applied-voucher">
                      Voucher đã áp dụng: <strong>{appliedVoucherCode}</strong>
                    </p>
                  )}
                  {dataVoucher && (
                    <p className="voucher-discount">
                      Giảm giá:
                      {dataVoucher.type == 'PERCENT'
                        ? `${dataVoucher.value}%`
                        : formatCurrency(dataVoucher.value)}
                    </p>
                  )}
                </div>

                <Divider />

                <div className="total-payment-section">
                  <p className="final-total">
                    Tổng tiền cần thanh toán:
                    <span className="amount">{formatCurrency(getFinalPrice())}</span>
                  </p>
                  <Button
                    onClick={() =>
                      handleSubmit(calculateTotalPrice, dataItem._id, dataVoucher?._id)
                    }
                    type="primary"
                    size="large"
                    block
                    className="checkout-button"
                    loading={isLoading}
                  >
                    Tiến hành Thanh Toán
                  </Button>
                </div>
              </Card>
            ) : (
              <Card className="tuition-payment-card" bordered={false}>
                <h3 className="card-title">Chi Tiết Thanh Toán</h3>
                <Empty
                  image={Empty.PRESENTED_IMAGE_SIMPLE}
                  description="Vui lòng chọn một khóa học để xem chi tiết thanh toán."
                  style={{ padding: '20px' }}
                />
              </Card>
            )}
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default TuitionPage;
