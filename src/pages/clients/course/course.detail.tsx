import { useEffect, useState } from 'react';
import { App, Avatar, Button, Card, Col, Collapse, Divider, Layout, List, Rate, Row, Space, Typography } from 'antd';
import type { CollapseProps } from 'antd';
import { CheckCircleOutlined, ReadOutlined, UserOutlined } from '@ant-design/icons';
import {
  getCourseByIdAPI,
  getRegisteredCourses,
  getUserByIdAPI,
  registerCourseAPI,
} from '@/services/api';
import { useLocation } from 'react-router-dom';
import { Award, BookOpen, CalendarDays, Clock, Users } from 'lucide-react';
import 'styles/course.scss';

const { Content } = Layout;
const { Title, Paragraph, Text } = Typography;

const formatCurrency = (amount: number) => `${amount.toLocaleString('vi-VN')} VNĐ`;

const CourseDetailPage = () => {
  const [dataCourse, setDataCourse] = useState<ICourseModal | null>(null);
  const [informationLines, setInformationLines] = useState<string[]>([]);
  const [programLines, setProgramLines] = useState<string[]>([]);
  const [priceCourse, setPriceCourse] = useState<number>(0);
  const [infoTeacher, setInfoTeacher] = useState<IUserModal | null>(null);
  const [isExist, setIsExist] = useState<boolean>(false);
  const [isSubmit, setIsSubmit] = useState<boolean>(false);
  const location = useLocation();
  const { message } = App.useApp();

  useEffect(() => {
    const getID = location.pathname.split('/');
    const id = getID[2];
    const fetchCourse = async () => {
      const res = await getCourseByIdAPI(id);
      if (res.data) {
        setDataCourse(res.data);
        const newDes = String(res.data?.detail?.information || '')
          .split('\n')
          .filter(Boolean);
        setInformationLines(newDes);

        const newProgram = String(res.data?.detail?.program || '')
          .split('\n')
          .filter(Boolean);
        setProgramLines(newProgram);

        const infoTeacher = await getUserByIdAPI(res.data.teacher._id);
        setInfoTeacher(infoTeacher.data);
        setPriceCourse(+res.data.pricePerSession * +res.data.totalSessions);

        const listRegisteredCourses = await getRegisteredCourses();
        if (listRegisteredCourses.data.length > 0) {
          const result = listRegisteredCourses.data.find(item => res.data._id === item._id);
          if (result) setIsExist(true);
        }
      }
    };

    fetchCourse();
  }, [location]);

  const onRegisterCourse = async (id: string) => {
    setIsSubmit(true);
    const res = await registerCourseAPI(id);
    setTimeout(() => {
      setIsSubmit(false);
      if (res.data) {
        message.success('Đăng ký khóa học thành công!');
        setIsExist(true);
      }
    }, 900);
  };

  const items: CollapseProps['items'] = [
    {
      key: '1',
      label: 'Lộ trình học',
      children: (
        <List
          dataSource={programLines}
          renderItem={(item: string) => (
            <List.Item>
              <ReadOutlined style={{ marginRight: 12, color: '#0f766e' }} /> {item}
            </List.Item>
          )}
        />
      ),
    },
    {
      key: '2',
      label: 'Tài liệu và định hướng',
      children: (
        <List
          dataSource={dataCourse?.description ? [dataCourse.description] : []}
          renderItem={(item: string) => (
            <List.Item>
              <ReadOutlined style={{ marginRight: 12, color: '#0f766e' }} /> {item}
            </List.Item>
          )}
        />
      ),
    },
  ];

  return (
    <div className="course-detail-page">
      <section className="course-detail-hero">
        <div className="container">
          <Row gutter={[32, 32]} align="middle">
            <Col xs={24} lg={14}>
              <span className="course-kicker">
                <BookOpen size={16} /> Chi tiết khóa học
              </span>
              <Title level={1}>{dataCourse?.name}</Title>
              <Paragraph>{dataCourse?.description}</Paragraph>
              <Space wrap size={[16, 12]} className="course-detail-stats">
                <span>
                  <Rate disabled defaultValue={4.8} allowHalf /> <strong>4.8/5</strong>
                </span>
                <span>
                  <Clock size={17} /> {dataCourse?.totalSessions || 0} buổi học
                </span>
                <span>
                  <Users size={17} /> Lớp học nhỏ
                </span>
              </Space>
            </Col>
            <Col xs={24} lg={10}>
              <div className="course-detail-image">
                <img
                  src={`${import.meta.env.VITE_BACKEND_URL}/images/courses/${dataCourse?.thumbnail}`}
                  alt={dataCourse?.name}
                />
              </div>
            </Col>
          </Row>
        </div>
      </section>

      <Content className="container course-detail-content">
        <Row gutter={[28, 28]} align="top">
          <Col xs={24} lg={16}>
            <nav className="navigation-detail-course">
              <a className="navigation-item" href="#introduction-course">
                Tổng quan
              </a>
              <a className="navigation-item" href="#program-course">
                Lộ trình
              </a>
              <a className="navigation-item" href="#about-teacher">
                Giáo viên
              </a>
              <a className="navigation-item" href="#outcomes-course">
                Kết quả
              </a>
            </nav>

            <Card id="introduction-course" className="detail-section-card">
              <Title className="title-detail-course" level={3}>
                Tổng quan khóa học
              </Title>
              {informationLines.length > 0 ? (
                informationLines.map(line => <p key={line}>{line}</p>)
              ) : (
                <Paragraph>{dataCourse?.description}</Paragraph>
              )}
            </Card>

            <Card id="program-course" className="detail-section-card">
              <Title className="title-detail-course" level={3}>
                Chương trình học
              </Title>
              <Collapse items={items} defaultActiveKey={['1']} />
            </Card>

            <Card id="about-teacher" className="detail-section-card">
              <Title className="title-detail-course" level={3}>
                Giáo viên phụ trách
              </Title>
              <div className="teacher-detail-box">
                <Avatar
                  size={88}
                  src={`${import.meta.env.VITE_BACKEND_URL}/images/avatar/${infoTeacher?.avatar}`}
                  icon={<UserOutlined />}
                />
                <div>
                  <Title level={4}>{infoTeacher?.name || dataCourse?.teacher.name}</Title>
                  <Text strong>Chứng chỉ: {infoTeacher?.qualification || 'Đang cập nhật'}</Text>
                  <Paragraph>
                    Chuyên môn: {infoTeacher?.specialization || 'Giảng dạy tiếng Anh'}.
                    {infoTeacher?.phone ? ` Số điện thoại: ${infoTeacher.phone}.` : ''}
                    {infoTeacher?.email ? ` Email: ${infoTeacher.email}.` : ''}
                  </Paragraph>
                </div>
              </div>
            </Card>

            <Card id="outcomes-course" className="detail-section-card">
              <Title className="title-detail-course" level={3}>
                Sau khóa học bạn nhận được gì?
              </Title>
              <div className="outcome-grid">
                <div>
                  <Award size={24} />
                  <strong>Nền tảng chắc</strong>
                  <span>Củng cố phát âm, từ vựng và phản xạ theo đúng trình độ.</span>
                </div>
                <div>
                  <CalendarDays size={24} />
                  <strong>Lộ trình rõ</strong>
                  <span>Theo dõi tiến độ qua từng buổi học và bài luyện tập.</span>
                </div>
                <div>
                  <CheckCircleOutlined />
                  <strong>Sẵn sàng ứng dụng</strong>
                  <span>Ưu tiên kỹ năng dùng được trong lớp học, thi cử hoặc công việc.</span>
                </div>
              </div>
            </Card>
          </Col>

          <Col xs={24} lg={8}>
            <Card className="form-register-course">
              <div className="price">
                <Text type="secondary">Học phí trọn khóa</Text>
                <Title level={2}>{formatCurrency(priceCourse)}</Title>
              </div>
              {isExist ? (
                <Button disabled className="button">
                  Đã đăng ký
                </Button>
              ) : (
                <Button
                  loading={isSubmit}
                  onClick={() => onRegisterCourse(dataCourse?._id!)}
                  className="button"
                >
                  Đăng ký học ngay
                </Button>
              )}
              <Divider />
              <List
                dataSource={[
                  'Tư vấn đầu vào trước khi học',
                  'Theo dõi lịch học và điểm danh trên hệ thống',
                  'Giáo viên hỗ trợ trong suốt lộ trình',
                ]}
                renderItem={item => (
                  <List.Item>
                    <Space>
                      <CheckCircleOutlined style={{ color: '#0f766e' }} />
                      <Text>{item}</Text>
                    </Space>
                  </List.Item>
                )}
              />
            </Card>
          </Col>
        </Row>
      </Content>
    </div>
  );
};

export default CourseDetailPage;
