import React, { useState, useEffect } from 'react';
import { Layout, Typography, Table, DatePicker, Button, Card, Tag, Flex, Alert } from 'antd';
import { ReloadOutlined, UserOutlined } from '@ant-design/icons';
import type { TableProps } from 'antd';
import moment from 'moment';
import vi_VN from 'antd/es/locale/vi_VN'; // Import Ant Design's Vietnamese locale

import 'styles/salary.scss';

const { Content } = Layout;
const { Title, Text } = Typography;

// --- Interfaces (Khai báo kiểu dữ liệu) ---
interface TeachingSession {
  id: string;
  teacherId: string;
  teacherName: string;
  courseName: string;
  date: string; // Định dạng YYYY-MM-DD
  totalAmount: number; // Tổng tiền cho buổi này
  status: 'COMPLETED' | 'SCHEDULED' | 'CANCELLED';
}

interface Teacher {
  id: string;
  name: string;
  // Các thông tin khác của giáo viên nếu cần
}

// Interface cho dữ liệu đã được nhóm theo lớp học
interface GroupedCourseSalary {
  key: string; // Sử dụng courseName làm key
  courseName: string;
  numberOfSessions: number;
  totalCourseAmount: number;
}

// --- Dữ liệu giả (Fake Data) ---
const teachersData: Teacher[] = [
  { id: 'T001', name: 'Teacher' },
  { id: 'T002', name: 'Trần Thị B' },
  { id: 'T003', name: 'Lê Văn C' },
  { id: 'T004', name: 'Phạm Thị D' },
];

const teachingSessionsData: TeachingSession[] = [
  // Dữ liệu tháng 6/2025
  {
    id: 'S001',
    teacherId: 'T001',
    teacherName: 'Teacher',
    courseName: 'IELTS Advanced',
    date: '2025-06-01',
    totalAmount: 300000,
    status: 'COMPLETED',
  },
  {
    id: 'S002',
    teacherId: 'T001',
    teacherName: 'Teacher',
    courseName: 'General English Level 3',
    date: '2025-06-02',
    totalAmount: 300000,
    status: 'COMPLETED',
  },
  {
    id: 'S003',
    teacherId: 'T002',
    teacherName: 'Trần Thị B',
    courseName: 'Communication English',
    date: '2025-06-03',
    totalAmount: 220000,
    status: 'COMPLETED',
  },
  {
    id: 'S004',
    teacherId: 'T001',
    teacherName: 'Teacher',
    courseName: 'IELTS Advanced',
    date: '2025-06-05',
    totalAmount: 300000,
    status: 'COMPLETED',
  },
  {
    id: 'S010',
    teacherId: 'T001',
    teacherName: 'Teacher',
    courseName: 'IELTS Advanced',
    date: '2025-06-08',
    totalAmount: 300000,
    status: 'COMPLETED',
  }, // Thêm 1 buổi cho A trong tháng 6
  {
    id: 'S011',
    teacherId: 'T001',
    teacherName: 'Teacher',
    courseName: 'General English Level 3',
    date: '2025-06-09',
    totalAmount: 300000,
    status: 'COMPLETED',
  }, // Thêm 1 buổi cho A trong tháng 6

  // Dữ liệu tháng 7/2025 (Tháng hiện tại theo môi trường Gemini)
  {
    id: 'S005',
    teacherId: 'T003',
    teacherName: 'Lê Văn C',
    courseName: 'Kids English Fun',
    date: '2025-07-06',
    totalAmount: 180000,
    status: 'COMPLETED',
  },
  {
    id: 'S006',
    teacherId: 'T001',
    teacherName: 'Teacher',
    courseName: 'IELTS Advanced',
    date: '2025-07-01',
    totalAmount: 300000,
    status: 'COMPLETED',
  },
  {
    id: 'S007',
    teacherId: 'T002',
    teacherName: 'Trần Thị B',
    courseName: 'Communication English',
    date: '2025-07-02',
    totalAmount: 220000,
    status: 'CANCELLED',
  }, // Buổi bị hủy
  {
    id: 'S008',
    teacherId: 'T004',
    teacherName: 'Phạm Thị D',
    courseName: 'Business English',
    date: '2025-07-03',
    totalAmount: 315000,
    status: 'COMPLETED',
  },
  {
    id: 'S012',
    teacherId: 'T001',
    teacherName: 'Teacher',
    courseName: 'General English Level 3',
    date: '2025-07-05',
    totalAmount: 300000,
    status: 'COMPLETED',
  }, // Thêm 1 buổi cho A trong tháng 7
  {
    id: 'S013',
    teacherId: 'T001',
    teacherName: 'Teacher',
    courseName: 'IELTS Advanced',
    date: '2025-07-10',
    totalAmount: 300000,
    status: 'COMPLETED',
  }, // Thêm 1 buổi cho A trong tháng 7

  // Dữ liệu tháng 8/2025
  {
    id: 'S009',
    teacherId: 'T001',
    teacherName: 'Teacher',
    courseName: 'IELTS Advanced',
    date: '2025-08-01',
    totalAmount: 300000,
    status: 'COMPLETED',
  },
];

// Hàm định dạng tiền tệ Việt Nam Đồng
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(amount);
};

const SalaryPage: React.FC = () => {
  const [loggedInTeacherId] = useState<string | null>('T001'); // Giả lập ID giáo viên đăng nhập
  const [selectedMonth, setSelectedMonth] = useState<moment.Moment>(moment());
  const [groupedCourseSalaries, setGroupedCourseSalaries] = useState<GroupedCourseSalary[]>([]);
  const [totalSalary, setTotalSalary] = useState<number>(0);
  const [loggedInTeacherName, setLoggedInTeacherName] = useState<string>('');

  // Tìm tên giáo viên khi loggedInTeacherId thay đổi
  useEffect(() => {
    if (loggedInTeacherId) {
      const teacher = teachersData.find(t => t.id === loggedInTeacherId);
      if (teacher) {
        setLoggedInTeacherName(teacher.name);
      } else {
        setLoggedInTeacherName('Không xác định');
      }
    } else {
      setLoggedInTeacherName('');
    }
  }, [loggedInTeacherId]);

  // Lọc và nhóm dữ liệu mỗi khi giáo viên đăng nhập hoặc tháng thay đổi
  useEffect(() => {
    if (!loggedInTeacherId) {
      setGroupedCourseSalaries([]);
      setTotalSalary(0);
      return;
    }

    const completedSessionsForCurrentTeacher = teachingSessionsData.filter(session => {
      const sessionDate = moment(session.date);
      const isWithinMonth =
        sessionDate.month() === selectedMonth.month() &&
        sessionDate.year() === selectedMonth.year();
      const isCurrentTeacher = session.teacherId === loggedInTeacherId;
      return isWithinMonth && isCurrentTeacher && session.status === 'COMPLETED';
    });

    // Nhóm các buổi dạy theo lớp học
    const groupedData = completedSessionsForCurrentTeacher.reduce(
      (acc, session) => {
        if (!acc[session.courseName]) {
          acc[session.courseName] = {
            key: session.courseName, // Key cho bảng
            courseName: session.courseName,
            numberOfSessions: 0,
            totalCourseAmount: 0,
          };
        }
        acc[session.courseName].numberOfSessions += 1;
        acc[session.courseName].totalCourseAmount += session.totalAmount;
        return acc;
      },
      {} as { [key: string]: GroupedCourseSalary }
    ); // Khởi tạo với một kiểu dictionary

    const result = Object.values(groupedData); // Chuyển đổi object thành mảng
    setGroupedCourseSalaries(result);

    // Tính tổng lương từ các buổi đã lọc (hoặc từ dữ liệu đã nhóm)
    const sumSalary = result.reduce((sum, course) => sum + course.totalCourseAmount, 0);
    setTotalSalary(sumSalary);
  }, [loggedInTeacherId, selectedMonth]);

  // Cột cho bảng Ant Design (đã thay đổi)
  const columns: TableProps<GroupedCourseSalary>['columns'] = [
    {
      title: 'Tên lớp học',
      dataIndex: 'courseName',
      key: 'courseName',
      width: 300,
    },
    {
      title: 'Số buổi đã dạy',
      dataIndex: 'numberOfSessions',
      key: 'numberOfSessions',
      width: 150,
      align: 'center',
    },
    {
      title: 'Tổng lương lớp đó',
      dataIndex: 'totalCourseAmount',
      key: 'totalCourseAmount',
      render: text => formatCurrency(text),
      width: 200,
      align: 'right',
    },
  ];

  const handleResetMonth = () => {
    setSelectedMonth(moment());
  };

  if (!loggedInTeacherId) {
    return (
      <Layout className="salary-page-layout">
        <Content className="salary-page-content container" style={{ paddingTop: '80px' }}>
          <Alert
            message="Truy cập bị từ chối"
            description="Vui lòng đăng nhập với tài khoản giáo viên để xem thông tin lương."
            type="warning"
            showIcon
            closable
            style={{ maxWidth: '600px', margin: '0 auto' }}
          />
        </Content>
      </Layout>
    );
  }

  return (
    <Layout className="salary-page-layout">
      <Content className="salary-page-content container">
        <Title level={2} className="page-title">
          <i className="fas fa-money-bill-wave" style={{ marginRight: '10px' }}></i>
          Bảng Lương
        </Title>
        <Text className="page-description">
          <UserOutlined style={{ marginRight: '8px' }} />
          Chào mừng, **{loggedInTeacherName}**! Dưới đây là tổng quan lương theo các lớp bạn đã dạy.
        </Text>

        <Card className="salary-summary-card shadow-effect">
          <Card
            title={`Tổng hợp lương theo lớp trong Tháng ${selectedMonth.format('MM/YYYY')}`}
            className="session-table-card shadow-effect"
          >
            <Table
              columns={columns}
              dataSource={groupedCourseSalaries}
              rowKey="key" // Sử dụng courseName làm key
              pagination={false} // Không cần phân trang nếu dữ liệu ít
              bordered
              locale={{ emptyText: 'Không có buổi dạy nào hoàn thành trong tháng này.' }}
            />
          </Card>

          <div className="salary-total-box">
            <Text strong className="total-label">
              Tổng lương tháng {selectedMonth.format('MM/YYYY')}:
            </Text>
            <Text className="total-amount">{formatCurrency(totalSalary)}</Text>
          </div>
        </Card>
      </Content>
    </Layout>
  );
};

export default SalaryPage;
