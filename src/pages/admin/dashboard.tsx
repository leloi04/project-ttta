import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Layout,
  Typography,
  Row,
  Col,
  Card,
  Space,
  DatePicker,
  Button,
  Radio,
  Spin,
  Empty,
  Flex,
  Table,
  Tag,
} from 'antd';
import {
  DollarOutlined,
  UsergroupAddOutlined,
  LineChartOutlined,
  CalendarOutlined,
  WalletOutlined,
  MoneyCollectOutlined,
  BarChartOutlined,
} from '@ant-design/icons';
import type { RadioChangeEvent } from 'antd';
import type { RangePickerProps } from 'antd/es/date-picker';
import dayjs, { Dayjs } from 'dayjs';
import advancedFormat from 'dayjs/plugin/advancedFormat';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import localeData from 'dayjs/plugin/localeData';
import weekday from 'dayjs/plugin/weekday';
import localizedFormat from 'dayjs/plugin/localizedFormat';

// Import chart components (You'll need to install a charting library like Recharts or Chart.js)
// For this example, I'll use placeholders but recommend Recharts for easy integration.
// npm install recharts
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';

import 'styles/dashboard.scss'; // Your SCSS for styling

dayjs.extend(advancedFormat);
dayjs.extend(customParseFormat);
dayjs.extend(localeData);
dayjs.extend(weekday);
dayjs.extend(localizedFormat);

const { Content } = Layout;
const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

// --- Interfaces for Data (Mock Data) ---
interface FinancialSummary {
  projectedStudentPayments: number;
  collectedStudentPayments: number;
  paidToTeachers: number;
  netRevenue: number;
}

interface FinancialDataPoint {
  period: string; // e.g., "Tháng 1", "Q1", "2024"
  projected: number;
  collected: number;
  paid: number;
}

interface StudentTrendDataPoint {
  period: string; // e.g., "Tháng 1", "Q1", "2024"
  newStudents: number;
  activeStudents: number;
  droppedStudents: number;
}

interface DetailedTransaction {
  id: string;
  type: 'payment' | 'payout'; // payment from student, payout to teacher
  date: string;
  description: string;
  amount: number;
  status: 'paid' | 'pending' | 'partially_paid'; // For student payments
  relatedEntity: string; // Student name or Teacher name
}

// --- Mock API Calls (Replace with actual backend calls) ---
const fetchDashboardData = async (
  periodType: 'month' | 'quarter' | 'year' | 'custom',
  startDate: Dayjs | null,
  endDate: Dayjs | null
): Promise<{
  summary: FinancialSummary;
  financialChartData: FinancialDataPoint[];
  studentChartData: StudentTrendDataPoint[];
  transactions: DetailedTransaction[];
}> => {
  return new Promise(resolve => {
    setTimeout(() => {
      // Basic mock data generation
      const baseProjected = Math.floor(Math.random() * 50000000) + 10000000; // 10M - 60M
      const baseCollected = baseProjected * (0.7 + Math.random() * 0.2); // 70-90% of projected
      const basePaid = baseCollected * (0.4 + Math.random() * 0.2); // 40-60% of collected

      const summary: FinancialSummary = {
        projectedStudentPayments: baseProjected,
        collectedStudentPayments: baseCollected,
        paidToTeachers: basePaid,
        netRevenue: baseCollected - basePaid,
      };

      const financialChartData: FinancialDataPoint[] = [];
      const studentChartData: StudentTrendDataPoint[] = [];
      const transactions: DetailedTransaction[] = [];

      let currentPeriodDate = startDate ? dayjs(startDate) : dayjs().startOf('month');
      const endPeriodDate = endDate ? dayjs(endDate) : dayjs().endOf('month');

      while (
        currentPeriodDate.isBefore(endPeriodDate) ||
        currentPeriodDate.isSame(endPeriodDate, 'month')
      ) {
        let periodLabel = '';
        if (periodType === 'month' || periodType === 'custom') {
          periodLabel = `Tháng ${currentPeriodDate.month() + 1}/${currentPeriodDate.year()}`;
        } else if (periodType === 'quarter') {
          periodLabel = `Q${currentPeriodDate.quarter()}/${currentPeriodDate.year()}`;
        } else if (periodType === 'year') {
          periodLabel = `${currentPeriodDate.year()}`;
          // For year, only add one data point
          if (financialChartData.some(d => d.period === periodLabel)) break;
        }

        const projected = Math.floor((baseProjected * (0.8 + Math.random() * 0.4)) / 12);
        const collected = Math.floor(projected * (0.7 + Math.random() * 0.2));
        const paid = Math.floor(collected * (0.4 + Math.random() * 0.2));

        financialChartData.push({
          period: periodLabel,
          projected,
          collected,
          paid,
        });

        studentChartData.push({
          period: periodLabel,
          newStudents: Math.floor(Math.random() * 50) + 10,
          activeStudents: Math.floor(Math.random() * 500) + 100,
          droppedStudents: Math.floor(Math.random() * 20) + 5,
        });

        // Add some mock transactions
        transactions.push({
          id: `pay-${Math.random().toString(36).substr(2, 9)}`,
          type: 'payment',
          date: currentPeriodDate.format('DD/MM/YYYY'),
          description: `Thanh toán học phí khóa ${Math.random() < 0.5 ? 'IELTS' : 'Giao tiếp'}`,
          amount: Math.floor(Math.random() * 5000000) + 500000,
          status: Math.random() < 0.7 ? 'paid' : 'partially_paid',
          relatedEntity: `Học viên ${Math.floor(Math.random() * 1000)}`,
        });
        transactions.push({
          id: `payout-${Math.random().toString(36).substr(2, 9)}`,
          type: 'payout',
          date: currentPeriodDate.format('DD/MM/YYYY'),
          description: `Thanh toán lương tháng ${currentPeriodDate.month() + 1} cho giáo viên`,
          amount: Math.floor(Math.random() * 10000000) + 1000000,
          status: 'paid',
          relatedEntity: `Giáo viên ${Math.floor(Math.random() * 50)}`,
        });

        if (periodType === 'month' || periodType === 'custom') {
          currentPeriodDate = currentPeriodDate.add(1, 'month');
        } else if (periodType === 'quarter') {
          currentPeriodDate = currentPeriodDate.add(1, 'quarter');
        } else if (periodType === 'year') {
          currentPeriodDate = currentPeriodDate.add(1, 'year');
        }
      }

      resolve({ summary, financialChartData, studentChartData, transactions });
    }, 800); // Simulate network delay
  });
};

const DashboardPage: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [periodType, setPeriodType] = useState<'month' | 'quarter' | 'year' | 'custom'>('month');
  const [startDate, setStartDate] = useState<Dayjs | null>(dayjs().startOf('month'));
  const [endDate, setEndDate] = useState<Dayjs | null>(dayjs().endOf('month'));
  const [summary, setSummary] = useState<FinancialSummary | null>(null);
  const [financialChartData, setFinancialChartData] = useState<FinancialDataPoint[]>([]);
  const [studentChartData, setStudentChartData] = useState<StudentTrendDataPoint[]>([]);
  const [transactions, setTransactions] = useState<DetailedTransaction[]>([]);

  const fetchAndSetData = useCallback(async () => {
    setLoading(true);
    const data = await fetchDashboardData(periodType, startDate, endDate);
    setSummary(data.summary);
    setFinancialChartData(data.financialChartData);
    setStudentChartData(data.studentChartData);
    setTransactions(data.transactions);
    setLoading(false);
  }, [periodType, startDate, endDate]);

  useEffect(() => {
    fetchAndSetData();
  }, [fetchAndSetData]); // Re-fetch data when filters change

  const handlePeriodTypeChange = (e: RadioChangeEvent) => {
    const type = e.target.value as typeof periodType;
    setPeriodType(type);
    // Reset dates based on type
    const now = dayjs();
    if (type === 'month') {
      setStartDate(now.startOf('month'));
      setEndDate(now.endOf('month'));
    } else if (type === 'quarter') {
      setStartDate(now.startOf('quarter'));
      setEndDate(now.endOf('quarter'));
    } else if (type === 'year') {
      setStartDate(now.startOf('year'));
      setEndDate(now.endOf('year'));
    } else if (type === 'custom') {
      // Keep current custom range or set a default
      if (!startDate || !endDate) {
        setStartDate(now.subtract(1, 'month').startOf('month')); // Default last month
        setEndDate(now.subtract(1, 'month').endOf('month'));
      }
    }
  };

  const onRangeChange: RangePickerProps['onChange'] = dates => {
    if (dates) {
      setStartDate(dates[0]);
      setEndDate(dates[1]);
    } else {
      setStartDate(null);
      setEndDate(null);
    }
  };

  const formatCurrency = (amount: number | undefined | null) => {
    if (typeof amount !== 'number') return '0 VNĐ';
    return `${amount.toLocaleString('vi-VN')} VNĐ`;
  };

  // Define resetFilters function
  const resetFilters = useCallback(() => {
    setPeriodType('month');
    setStartDate(dayjs().startOf('month'));
    setEndDate(dayjs().endOf('month'));
    // No need to call fetchAndSetData directly here,
    // as changing periodType/startDate/endDate will trigger
    // the useEffect that calls fetchAndSetData.
  }, []);

  const transactionColumns = useMemo(
    () => [
      {
        title: 'ID Giao dịch',
        dataIndex: 'id',
        key: 'id',
      },
      {
        title: 'Ngày',
        dataIndex: 'date',
        key: 'date',
      },
      {
        title: 'Loại',
        dataIndex: 'type',
        key: 'type',
        render: (type: 'payment' | 'payout') => (
          <Tag color={type === 'payment' ? 'green' : 'blue'}>
            {type === 'payment' ? 'Thu' : 'Chi'}
          </Tag>
        ),
      },
      {
        title: 'Mô tả',
        dataIndex: 'description',
        key: 'description',
      },
      {
        title: 'Số tiền',
        dataIndex: 'amount',
        key: 'amount',
        render: (amount: number) => <Text strong>{formatCurrency(amount)}</Text>,
      },
      {
        title: 'Trạng thái',
        dataIndex: 'status',
        key: 'status',
        render: (status: 'paid' | 'pending' | 'partially_paid') => {
          let color = 'green';
          if (status === 'pending') color = 'volcano';
          if (status === 'partially_paid') color = 'gold';
          return (
            <Tag color={color}>
              {status === 'paid' ? 'Đã thu' : status === 'pending' ? 'Chờ duyệt' : 'Thu một phần'}
            </Tag>
          );
        },
      },
      {
        title: 'Đối tượng',
        dataIndex: 'relatedEntity',
        key: 'relatedEntity',
      },
    ],
    []
  );

  return (
    <Layout className="dashboard-layout">
      <Content className="dashboard-content container">
        <Title level={2} className="dashboard-title">
          Thống kê & Báo cáo
        </Title>

        {/* --- Filter & Period Selection --- */}
        <Card className="dashboard-filters" bordered={false}>
          <Space size="middle" wrap>
            <Text strong>Chọn khoảng thời gian:</Text>
            <Radio.Group onChange={handlePeriodTypeChange} value={periodType}>
              <Radio.Button value="month">Tháng này</Radio.Button>
              <Radio.Button value="quarter">Quý này</Radio.Button>
              <Radio.Button value="year">Năm này</Radio.Button>
              <Radio.Button value="custom">Tùy chỉnh</Radio.Button>
            </Radio.Group>
            {periodType === 'custom' && (
              <RangePicker
                value={[startDate, endDate]}
                onChange={onRangeChange}
                format="DD/MM/YYYY"
                locale={{
                  lang: {
                    rangeStart: 'Ngày bắt đầu',
                    rangeEnd: 'Ngày kết thúc',
                    today: 'Hôm nay',
                    now: 'Bây giờ',
                    backToToday: 'Về hôm nay',
                    ok: 'OK',
                    clear: 'Xóa',
                    month: 'Tháng',
                    year: 'Năm',
                    timeSelect: 'Chọn giờ',
                    dateSelect: 'Chọn ngày',
                    monthSelect: 'Chọn tháng',
                    yearSelect: 'Chọn năm',
                    decadeSelect: 'Chọn thập kỷ',
                    dateFormat: 'DD/MM/YYYY',
                    dateTimeFormat: 'DD/MM/YYYY HH:mm:ss',
                    previousMonth: 'Tháng trước',
                    nextMonth: 'Tháng sau',
                    previousYear: 'Năm trước',
                    nextYear: 'Năm sau',
                    previousDecade: 'Thập kỷ trước',
                    nextDecade: 'Thập kỷ sau',
                    previousCentury: 'Thế kỷ trước',
                    nextCentury: 'Thế kỷ sau',
                    placeholder: ['Ngày bắt đầu', 'Ngày kết thúc'],
                    // Week text (optional, but good for completeness)
                    weekFormat: 'WW',
                    // Header for week numbers, if used
                    // weekPlaceholder: 'Tuần',
                  },
                  timePickerLocale: {
                    // This is for time picker inside date picker
                    placeholder: ['Giờ', 'Phút', 'Giây'],
                  },
                  dateFormat: 'DD/MM/YYYY',
                  dateTimeFormat: 'DD/MM/YYYY HH:mm:ss',
                  weekFormat: 'wo-YY', // e.g., 25-24
                  monthFormat: 'MM/YYYY',
                  quarterFormat: 'QQ/YYYY', // Example for quarter
                }}
              />
            )}
            <Button type="primary" onClick={fetchAndSetData} loading={loading}>
              <BarChartOutlined /> Xem báo cáo
            </Button>
          </Space>
        </Card>

        <Spin spinning={loading} tip="Đang tải dữ liệu..." size="large">
          {summary && financialChartData.length > 0 && studentChartData.length > 0 ? (
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              {/* --- Summary Cards --- */}
              <Row gutter={[24, 24]}>
                <Col xs={24} sm={12} lg={6}>
                  <Card className="summary-card projected" bordered={false}>
                    <Flex justify="space-between" align="center">
                      <div>
                        <Text className="card-label">Dự kiến học sinh đóng</Text>
                        <Title level={4} className="card-value">
                          {formatCurrency(summary.projectedStudentPayments)}
                        </Title>
                      </div>
                      <DollarOutlined className="card-icon" />
                    </Flex>
                  </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                  <Card className="summary-card collected" bordered={false}>
                    <Flex justify="space-between" align="center">
                      <div>
                        <Text className="card-label">Đã thu từ học sinh</Text>
                        <Title level={4} className="card-value">
                          {formatCurrency(summary.collectedStudentPayments)}
                        </Title>
                      </div>
                      <MoneyCollectOutlined className="card-icon" />
                    </Flex>
                  </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                  <Card className="summary-card paid-teacher" bordered={false}>
                    <Flex justify="space-between" align="center">
                      <div>
                        <Text className="card-label">Đã trả giáo viên</Text>
                        <Title level={4} className="card-value">
                          {formatCurrency(summary.paidToTeachers)}
                        </Title>
                      </div>
                      <WalletOutlined className="card-icon" />
                    </Flex>
                  </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                  <Card className="summary-card net-revenue" bordered={false}>
                    <Flex justify="space-between" align="center">
                      <div>
                        <Text className="card-label">Doanh thu thuần</Text>
                        <Title level={4} className="card-value">
                          {formatCurrency(summary.netRevenue)}
                        </Title>
                      </div>
                      <LineChartOutlined className="card-icon" />
                    </Flex>
                  </Card>
                </Col>
              </Row>

              {/* --- Financial Overview Section --- */}
              <Row gutter={[24, 24]}>
                <Col xs={24} lg={12}>
                  <Card
                    title={
                      <>
                        <BarChartOutlined /> Biểu đồ Tài chính
                      </>
                    }
                    bordered={false}
                    className="chart-card"
                  >
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart
                        data={financialChartData}
                        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="period" />
                        <YAxis tickFormatter={value => `${(value / 1000000).toFixed(1)}M`} />{' '}
                        {/* Format to Millions */}
                        <Tooltip formatter={(value: number) => formatCurrency(value)} />
                        <Legend />
                        <Bar dataKey="projected" name="Dự kiến đóng" fill="#8884d8" />
                        <Bar dataKey="collected" name="Đã thu" fill="#82ca9d" />
                        <Bar dataKey="paid" name="Đã trả giáo viên" fill="#ffc658" />
                      </BarChart>
                    </ResponsiveContainer>
                  </Card>
                </Col>
                <Col xs={24} lg={12}>
                  <Card
                    title={
                      <>
                        <UsergroupAddOutlined /> Biểu đồ Học sinh
                      </>
                    }
                    bordered={false}
                    className="chart-card"
                  >
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart
                        data={studentChartData}
                        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="period" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="newStudents"
                          name="Học sinh mới"
                          stroke="#8884d8"
                          activeDot={{ r: 8 }}
                        />
                        <Line
                          type="monotone"
                          dataKey="activeStudents"
                          name="Tổng học sinh"
                          stroke="#82ca9d"
                        />
                        <Line
                          type="monotone"
                          dataKey="droppedStudents"
                          name="Học sinh dừng"
                          stroke="#ffc658"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </Card>
                </Col>
              </Row>

              {/* --- Detailed Transactions Table --- */}
              <Card
                title={
                  <>
                    <CalendarOutlined /> Giao dịch chi tiết
                  </>
                }
                bordered={false}
                className="detailed-table-card"
              >
                <Table
                  dataSource={transactions}
                  columns={transactionColumns}
                  rowKey="id"
                  pagination={{ pageSize: 5 }} // Adjust as needed
                  scroll={{ x: 'max-content' }}
                />
              </Card>
            </Space>
          ) : (
            <Empty
              description={
                <Title level={4} type="secondary">
                  Không có dữ liệu để hiển thị. Vui lòng chọn khoảng thời gian.
                </Title>
              }
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              className="empty-dashboard-data"
            >
              <Button type="primary" onClick={resetFilters}>
                Đặt lại bộ lọc
              </Button>
            </Empty>
          )}
        </Spin>
      </Content>
    </Layout>
  );
};

export default DashboardPage;
