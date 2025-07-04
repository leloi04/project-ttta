import React, { useEffect, useState } from 'react';
import {
  Layout,
  Menu,
  Button,
  Typography,
  Row,
  Col,
  Card,
  Space,
  Divider,
  List,
  Collapse,
  Avatar,
  Rate,
  Carousel,
  type CollapseProps,
  App,
} from 'antd';
import {
  CheckCircleOutlined,
  UserOutlined,
  StarOutlined,
  PlayCircleOutlined,
  FacebookOutlined,
  TwitterOutlined,
  LinkedinOutlined,
  ReadOutlined,
  CaretRightOutlined,
} from '@ant-design/icons';
import {
  getCourseByIdAPI,
  getRegisteredCourses,
  getUserByIdAPI,
  registerCourseAPI,
} from '@/services/api';
import { useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons';

const { Header, Content, Footer } = Layout;
const { Title, Paragraph, Text } = Typography;
const { Panel } = Collapse;

const CourseDetailPage = () => {
  const [dataCourse, setDataCourse] = useState<ICourseModal | null>(null);
  const [value, setValue] = useState<any>();
  const [valueProgram, setValueProgram] = useState<any>();
  const [priceCourse, setPriceCourse] = useState<number>(0);
  const [infoTeacher, setInfoTeacher] = useState<IUserModal | null>(null);
  const [isExist, setIsExist] = useState<boolean>(false);
  const [isSubmit, setIsSubmit] = useState<boolean>(false);
  const location = useLocation();
  const { message } = App.useApp();

  const courseData = {
    title: 'Khóa Học Lập Trình React Toàn Diện',
    tagline: 'Nắm vững React từ cơ bản đến nâng cao để xây dựng ứng dụng web hiện đại',
    description:
      'Khóa học này được thiết kế để giúp bạn trở thành một nhà phát triển React chuyên nghiệp. Bạn sẽ học cách xây dựng các giao diện người dùng phức tạp, quản lý trạng thái hiệu quả, và tối ưu hóa hiệu suất ứng dụng...',
    targetAudience: [
      'Lập trình viên Front-end muốn học React',
      'Người mới bắt đầu với lập trình web',
      'Sinh viên muốn nâng cao kỹ năng',
    ],
    whatYoullLearn: [
      'Thành thạo JSX, Components, Props, State',
      'Hiểu sâu về Hooks (useState, useEffect, useContext, useRef, useMemo, useCallback)',
      'Quản lý trạng thái với Redux Toolkit và React Query',
      'Xây dựng API với Node.js và Express',
      'Kiểm thử ứng dụng React với Jest và React Testing Library',
      'Triển khai ứng dụng lên Heroku/Vercel',
    ],
    curriculum: [
      {
        module: 'Module 1: Giới thiệu React & Cài đặt',
        lessons: [
          'Bài 1: React là gì?',
          'Bài 2: Cài đặt môi trường',
          'Bài 3: Cấu trúc dự án React',
        ],
      },
      {
        module: 'Module 2: Các khái niệm cơ bản của React',
        lessons: ['Bài 1: Component và Props', 'Bài 2: State và Lifecycle', 'Bài 3: Xử lý sự kiện'],
      },
      // ... thêm các module khác
    ],
    instructor: {
      name: 'Nguyễn Văn A',
      title: 'Chuyên gia Phát triển Web, 10 năm kinh nghiệm',
      bio: 'Anh Nguyễn Văn A là một Fullstack Developer với hơn 10 năm kinh nghiệm trong lĩnh vực phát triển phần mềm...',
      avatar: '',
    },
    testimonials: [
      {
        name: 'Phạm Thị B',
        quote:
          'Khóa học rất chi tiết và dễ hiểu, tôi đã có thể tự tin xây dựng dự án đầu tiên của mình.',
        rating: 5,
      },
      {
        name: 'Lê Văn C',
        quote: 'Giảng viên nhiệt tình, hỗ trợ nhanh chóng. Kiến thức được truyền đạt rất thực tế.',
        rating: 4.5,
      },
    ],
    price: '4.999.000 VNĐ',
    discountPrice: '3.999.000 VNĐ', // Nếu có khuyến mãi
    accessDuration: 'Truy cập trọn đời',
    guarantee: 'Đảm bảo hoàn tiền trong 7 ngày',
    faq: [
      {
        question: 'Tôi có cần kiến thức lập trình trước không?',
        answer: 'Bạn nên có kiến thức cơ bản về HTML, CSS và JavaScript.',
      },
      {
        question: 'Khóa học có chứng chỉ không?',
        answer: 'Có, bạn sẽ nhận được chứng chỉ hoàn thành khóa học.',
      },
    ],
    rating: 4.8,
    students: '1,250',
    level: 'Beginner - Intermediate',
  };

  useEffect(() => {
    const getID = location.pathname.split('/');
    const id = getID[2];
    const fetchCourse = async () => {
      const res = await getCourseByIdAPI(id);
      if (res.data) {
        setDataCourse(res.data);
        const newDes = JSON.stringify(res.data?.detail?.information).slice(1, -1).split('\\n');
        const line = newDes.map(item => {
          return <div>{item}</div>;
        });
        setValue(line);

        const newPg = JSON.stringify(res.data?.detail?.program).slice(1, -1).split('\\n');
        setValueProgram(newPg);

        const infoTeacher = await getUserByIdAPI(res.data.teacher._id);
        setInfoTeacher(infoTeacher.data);

        setPriceCourse(+res.data.pricePerSession * +res.data.totalSessions);

        const listRegisteredCourses = await getRegisteredCourses();
        if (listRegisteredCourses.data.length > 0) {
          const result = listRegisteredCourses.data.find(item => {
            return res.data._id == item._id;
          });
          if (result) {
            setIsExist(true);
          }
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
    }, 3000);
  };

  const items: CollapseProps['items'] = [
    {
      key: '1',
      label: 'Nội dung khóa học',
      children: (
        <List
          bordered
          dataSource={valueProgram}
          renderItem={(item: any) => (
            <List.Item style={{ fontSize: '1rem', fontWeight: '500' }}>
              <ReadOutlined style={{ marginRight: 16, color: '#1677FF' }} /> {item}
            </List.Item>
          )}
        />
      ),
    },
    {
      key: '2',
      label: 'Tài liệu khóa học',
      children: (
        <List
          bordered
          dataSource={[dataCourse?.description]}
          renderItem={(item: any) => (
            <List.Item style={{ fontSize: '1rem', fontWeight: '500', cursor: 'pointer' }}>
              <ReadOutlined style={{ marginRight: 16, color: '#1677FF' }} />{' '}
              <a href="#" style={{ textDecoration: 'none' }}>
                {item}
              </a>
            </List.Item>
          )}
        />
      ),
    },
  ];

  return (
    <Layout>
      {/* Content */}
      <Content className="container" style={{ marginTop: 64 }}>
        <div style={{ background: '#fff', minHeight: '80vh', borderRadius: 10 }}>
          {/* Hero Section */}
          <Row
            align="middle"
            style={{
              marginBottom: 40,
            }}
          >
            <Row
              style={{
                backgroundColor: '#E1E9FD',
                width: '100%',
                padding: '20px 30px',
                borderRadius: '10px 10px 0 0',
              }}
            >
              <Col xs={24} md={14}>
                <Title level={1}>{dataCourse?.name}</Title>
                <Paragraph style={{ fontSize: '1.25em', color: '#555', marginTop: 24 }}>
                  {dataCourse?.description}
                </Paragraph>
                <Space style={{ margin: '20px 0 0 0' }}>
                  <Rate disabled defaultValue={4.8} allowHalf />
                  <Text strong>{4.8}/5</Text>
                  <Divider type="vertical" />
                  <Text style={{ fontSize: '1.1em' }} strong>
                    Beginner - Intermediate
                  </Text>
                </Space>
                <div style={{ marginTop: 24, fontSize: '1.2em', color: '#555' }}>
                  <UserOutlined /> {dataCourse?.teacher.name} - Giảng viên của trung tâm tiếng anh
                </div>
              </Col>
            </Row>

            <Row gutter={[32, 32]} className="body-detail-course">
              <Col xs={24} lg={16} style={{ padding: '12px 24px 0 32px' }}>
                <Row className="navigation-detail-course">
                  <Col span={6}>
                    <a
                      className="navigation-item"
                      style={{ cursor: 'pointer' }}
                      href="#introduction-course"
                    >
                      Tổng quan
                    </a>
                  </Col>
                  <Col span={6}>
                    <a
                      className="navigation-item"
                      style={{ cursor: 'pointer' }}
                      href="#program-course"
                    >
                      Lộ trình
                    </a>
                  </Col>
                  <Col span={6}>
                    <a
                      className="navigation-item"
                      style={{ cursor: 'pointer' }}
                      href="#about-teacher"
                    >
                      Giảng viên
                    </a>
                  </Col>
                  <Col span={6}>
                    <a
                      className="navigation-item"
                      style={{ cursor: 'pointer' }}
                      href="#comment-course"
                    >
                      Nhận xét
                    </a>
                  </Col>
                  <Divider />
                </Row>

                {/* Course Overview */}
                <div id="introduction-course">
                  <Divider orientation="left">
                    <Title className="title-detail-course" level={3}>
                      Tổng quan khóa học
                    </Title>
                  </Divider>
                  <div style={{ fontSize: '1em' }}>{value}</div>
                </div>

                {/* Course Curriculum */}
                <div id="program-course">
                  <Divider orientation="left">
                    <Title className="title-detail-course" level={3}>
                      Chương trình học
                    </Title>
                  </Divider>
                  <Collapse
                    style={{
                      backgroundColor: '#E1E9FD',
                      fontSize: '1.35em',
                      fontWeight: '600',
                    }}
                    expandIcon={({ isActive }) =>
                      isActive ? (
                        <FontAwesomeIcon
                          style={{ fontSize: '0.9rem', marginTop: '5px', color: '#356DF1' }}
                          icon={faChevronUp}
                        />
                      ) : (
                        <FontAwesomeIcon
                          style={{ fontSize: '0.9rem', marginTop: '5px', color: '#356DF1' }}
                          icon={faChevronDown}
                        />
                      )
                    }
                    items={items}
                    defaultActiveKey={['1']}
                  />
                </div>

                {/* Instructor(s) Bio */}
                <div id="about-teacher">
                  <Divider orientation="left">
                    <Title className="title-detail-course" level={3}>
                      Giảng viên
                    </Title>
                  </Divider>
                  <Card>
                    <Row align="middle" gutter={24}>
                      <Col>
                        <Avatar
                          size={100}
                          src={courseData.instructor.avatar}
                          icon={<UserOutlined />}
                        />
                      </Col>
                      <Col flex="auto">
                        <Title style={{ marginTop: '12px' }} level={4}>
                          {infoTeacher?.name}
                        </Title>
                        <Text strong>Chứng chỉ: {infoTeacher?.qualification}</Text>
                        <Paragraph>
                          Chuyên môn: {infoTeacher?.specialization} - Số điện thoại:{' '}
                          {infoTeacher?.phone} - Email: {infoTeacher?.email}
                        </Paragraph>
                        <a
                          href={'#'}
                          // href={courseData.instructor.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <LinkedinOutlined style={{ fontSize: '24px' }} />
                        </a>
                      </Col>
                    </Row>
                  </Card>
                </div>

                {/* Testimonials */}
                <div id="comment-course">
                  <Divider orientation="left">
                    <Title className="title-detail-course" level={3}>
                      Học viên nói gì?
                    </Title>
                  </Divider>
                  <Carousel autoplay dots={{ className: 'slick-dots-white' }}>
                    {courseData.testimonials.map((testimonial, index) => (
                      <div key={index}>
                        <Card style={{ margin: '0 20px', textAlign: 'center', minHeight: 180 }}>
                          <Rate disabled defaultValue={testimonial.rating} allowHalf />
                          <Paragraph style={{ fontStyle: 'italic', marginTop: 10 }}>
                            "{testimonial.quote}"
                          </Paragraph>
                          <Text strong>- {testimonial.name}</Text>
                        </Card>
                      </div>
                    ))}
                  </Carousel>
                </div>
              </Col>

              {/* Pricing & Enrollment (Sidebar/Sticky) */}
              <Col xs={24} lg={8} style={{ marginTop: '-140px', padding: '0 32px 0 0' }}>
                <Card
                  className="form-register-course"
                  style={{
                    position: 'sticky',
                    top: 40,
                    zIndex: 1,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    borderRadius: '5px',
                  }}
                >
                  <div
                    className="form-register-image"
                    style={{
                      backgroundImage: `url(${import.meta.env.VITE_BACKEND_URL}/images/courses/${dataCourse?.thumbnail})`,
                      paddingTop: '100%',
                      margin: '-24px -24px 0',
                      borderRadius: '5px 5px 0 0',
                    }}
                  ></div>
                  <div className="price">
                    <span
                      style={{
                        fontSize: '1.1rem',
                        color: '#f5222d',
                        textDecoration: courseData.discountPrice ? 'line-through' : 'none',
                        marginRight: '8px',
                      }}
                    >
                      {courseData.price}
                    </span>

                    <span
                      style={{
                        fontSize: '1.5rem',
                      }}
                    >
                      {priceCourse} VNĐ
                    </span>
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
                  <List
                    itemLayout="horizontal"
                    dataSource={[
                      { icon: <CheckCircleOutlined />, text: courseData.accessDuration },
                      { icon: <CheckCircleOutlined />, text: courseData.guarantee },
                    ]}
                    renderItem={item => (
                      <List.Item>
                        <Space>
                          {item.icon}
                          <Text>{item.text}</Text>
                        </Space>
                      </List.Item>
                    )}
                  />
                </Card>
              </Col>
            </Row>
          </Row>

          {/* FAQ */}
          <Divider orientation="left" style={{ marginTop: 40 }}>
            <Title level={3}>Câu hỏi thường gặp</Title>
          </Divider>
          <Collapse>
            {courseData.faq.map((item, index) => (
              <Panel header={item.question} key={index}>
                <Paragraph>{item.answer}</Paragraph>
              </Panel>
            ))}
          </Collapse>

          {/* Final Call to Action */}
          <div style={{ textAlign: 'center', marginTop: 50, marginBottom: 50 }}>
            <Title level={2}>Sẵn sàng thay đổi sự nghiệp của bạn?</Title>
            <Paragraph>Đừng bỏ lỡ cơ hội, hãy đăng ký ngay hôm nay!</Paragraph>
            <Button type="primary" size="large">
              Đăng ký ngay
            </Button>
          </div>
        </div>
      </Content>
    </Layout>
  );
};

export default CourseDetailPage;
