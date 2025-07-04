import React, { useState, useEffect, useRef, useMemo } from 'react';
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
  Input,
  Select,
  Rate,
  Tag,
  Pagination,
  Tabs,
  Spin, // Thêm Spin để hiển thị loading
  Empty, // Thêm Empty để hiển thị khi không có khóa học
  Flex, // Thêm Flex từ antd
  type GetProps,
  type TabsProps,
  type PaginationProps,
} from 'antd';
import {
  SearchOutlined,
  UserOutlined,
  StarOutlined,
  PlayCircleOutlined,
  DollarOutlined,
} from '@ant-design/icons'; // Thêm DollarOutlined
import { Link } from 'react-router-dom';
import 'styles/course.scss';
// import { InputGroup, Kbd } from '@chakra-ui/react'; // Loại bỏ Chakra-UI nếu bạn không dùng chung
// import { LuSearch } from 'react-icons/lu'; // Loại bỏ nếu không dùng
import { getCoursesAPI } from '@/services/api';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserTie, faPlay, faSearch, faFilter } from '@fortawesome/free-solid-svg-icons'; // Thêm icon filter, search
import { useCurrentApp } from '@/components/context/app.context';

const { Content } = Layout;
const { Title, Text, Paragraph } = Typography;
const { Option } = Select; // Destructure Option từ Select

// Giả định interface cho Course
interface ICourseModal {
  _id: string;
  name: string;
  description: string;
  thumbnail: string;
  teacher: {
    _id: string;
    name: string;
  };
  pricePerSession: number;
  totalSessions: number;
  averageRating?: number; // Giả định có trường này
  registeredBy?: { userId: { name: string } }[]; // Giả định có trường này để đếm số học viên
  // Thêm các trường khác nếu có
}

// Hàm format tiền tệ
const formatCurrency = (amount: number | undefined | null) => {
  if (typeof amount !== 'number') return '0 VNĐ';
  return `${amount.toLocaleString('vi-VN')} VNĐ`;
};

const CoursePage = () => {
  const { user } = useCurrentApp();
  const [current, setCurrent] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(12); // Thay đổi pageSize để hiển thị nhiều hơn
  const [total, setTotal] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [searchKeyword, setSearchKeyword] = useState<string>(''); // State cho ô tìm kiếm
  const [categoryFilter, setCategoryFilter] = useState<string>(''); // State cho bộ lọc category
  const [sortQuery, setSortQuery] = useState<string>('-sort'); // Mặc định sắp xếp theo mới nhất
  const [listCourse, setListCourse] = useState<ICourseModal[]>([]);
  const [activeTabKey, setActiveTabKey] = useState<string>('all'); // State cho active tab

  // Hàm xử lý khi thay đổi tab
  const handleTabChange = (key: string) => {
    setActiveTabKey(key);
    setCurrent(1); // Reset trang về 1 khi đổi tab
    // Cập nhật filter dựa trên key của tab (cần API hỗ trợ lọc theo category)
    if (key === 'all') {
      setCategoryFilter('');
    } else {
      setCategoryFilter(`category=${key}`); // Giả định key là ID của category
    }
  };

  // Hàm xử lý tìm kiếm
  const onSearch = (value: string) => {
    setSearchKeyword(value.trim());
    setCurrent(1); // Reset trang về 1 khi tìm kiếm
  };

  // Hàm xử lý bộ lọc sắp xếp
  const handleSortChange = (value: string) => {
    setSortQuery(value);
    setCurrent(1); // Reset trang về 1 khi sắp xếp
  };

  // Tạo query string dựa trên các state
  const buildQuery = useMemo(() => {
    let query = `current=${current}&pageSize=${pageSize}&populate=registeredBy.userId,teacher&fields=registeredBy.userId.name,teacher.name&isOpen=true`;

    if (searchKeyword) {
      query += `&name=${encodeURIComponent(searchKeyword)}`; // Giả sử API tìm kiếm theo tên khóa học
    }
    if (categoryFilter) {
      query += `&${categoryFilter}`;
    }
    if (sortQuery) {
      query += `&sort=${sortQuery}`;
    }
    return query;
  }, [current, pageSize, searchKeyword, categoryFilter, sortQuery]);

  useEffect(() => {
    const fetchCourse = async () => {
      setIsLoading(true);
      const res = await getCoursesAPI(buildQuery);
      if (res && res.data) {
        setListCourse(res.data.result);
        setTotal(res.data.meta.total);
      } else {
        setListCourse([]);
        setTotal(0);
      }
      setIsLoading(false);
    };

    fetchCourse();
  }, [buildQuery]);

  // Tabs items (ví dụ các danh mục khóa học, bạn cần lấy từ API nếu có)
  const items: TabsProps['items'] = [
    {
      key: 'all',
      label: 'Tất cả khóa học',
    },
    {
      key: 'beginner', // Giả định đây là category ID
      label: 'Khóa học sơ cấp',
    },
    {
      key: 'intermediate',
      label: 'Khóa học trung cấp',
    },
    {
      key: 'advanced',
      label: 'Khóa học cao cấp',
    },
    {
      key: 'exam_prep',
      label: 'Luyện thi',
    },
  ];

  const handlePaginationChange = (page: number, newPageSize: number) => {
    setCurrent(page);
    setPageSize(newPageSize);
  };

  return (
    <Layout className="course-listing-layout">
      {/* Hero Banner Section */}
      <div className="hero-banner">
        <div className="container hero-content">
          <Title level={1} className="hero-title" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
            Khám phá các khóa học phù hợp với bạn
          </Title>
          <Paragraph
            className="hero-subtitle"
            style={{ color: 'rgba(255, 255, 255, 0.9)', margin: '24px 0', fontSize: '16px' }}
          >
            Nâng cao kỹ năng, phát triển sự nghiệp cùng chúng tôi với những khóa học chất lượng cao,
            được thiết kế bởi đội ngũ giáo viên giàu kinh nghiệm.
          </Paragraph>
          <div className="hero-search-bar">
            <Input.Search
              placeholder="Tìm kiếm khóa học (ví dụ: IELTS, Giao tiếp cơ bản)"
              allowClear
              enterButton={
                <Button type="primary" icon={<SearchOutlined />}>
                  Tìm kiếm
                </Button>
              }
              size="large"
              onSearch={onSearch}
              className="custom-search-input"
            />
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <Content className="main-content-area container">
        <div className="filter-and-sort-section">
          <Row gutter={[16, 16]} align="middle">
            <Col xs={24} md={16} lg={18}>
              <Tabs
                defaultActiveKey="all"
                items={items}
                onChange={handleTabChange}
                activeKey={activeTabKey}
                className="course-tabs"
              />
            </Col>
            <Col xs={24} md={8} lg={6}>
              <Flex align="center" gap={8} justify="end">
                <Text strong>
                  <FontAwesomeIcon icon={faFilter} /> Sắp xếp theo:
                </Text>
                <Select
                  defaultValue="-sort"
                  style={{ width: 180 }}
                  onChange={handleSortChange}
                  className="sort-select"
                >
                  <Option value="-sort">Mới nhất</Option>
                  <Option value="pricePerSession">Giá thấp đến cao</Option>
                  <Option value="-pricePerSession">Giá cao đến thấp</Option>
                  <Option value="-averageRating">Đánh giá cao nhất</Option>
                </Select>
              </Flex>
            </Col>
          </Row>
          <Divider className="section-divider" />
        </div>

        {/* Course Listing Area */}
        <Spin spinning={isLoading} tip="Đang tải khóa học..." size="large">
          <div className="course-grid-container">
            {listCourse.length > 0 ? (
              <Row gutter={[5, 5]}>
                {listCourse.map(course => (
                  <Col key={course._id} xs={24} sm={12} md={8} lg={6}>
                    {' '}
                    {/* Tăng lg lên 6 để có 4 cột trên desktop */}
                    <Link to={`/courses/${course._id}`} className="course-card-link">
                      <Card
                        className="course-card"
                        hoverable
                        cover={
                          <div className="course-card-image-wrapper">
                            <img
                              alt={course.name}
                              src={`${import.meta.env.VITE_BACKEND_URL}/images/courses/${course.thumbnail}`}
                              className="course-card-image"
                            />
                          </div>
                        }
                      >
                        <Card.Meta
                          title={<div className="course-title-truncate">{course?.name}</div>}
                          description={
                            <Space direction="vertical" size={5} style={{ width: '100%' }}>
                              <Text className="course-teacher">
                                <FontAwesomeIcon icon={faUserTie} style={{ marginRight: 8 }} />
                                {course.teacher.name}
                              </Text>

                              {/* Rating và số học viên */}
                              <Flex align="center" justify="space-between" className="course-stats">
                                <Space size={4}>
                                  <Rate
                                    allowHalf
                                    defaultValue={course.averageRating || 4.5}
                                    disabled
                                    className="course-rating"
                                  />
                                  <Text type="secondary" className="rating-value">
                                    {course.averageRating?.toFixed(1) || '4.5'}
                                  </Text>
                                </Space>
                                <Space size={4}>
                                  <UserOutlined className="student-icon" />
                                  <Text type="secondary" className="student-count">
                                    {course.registeredBy?.length || 0} học viên
                                  </Text>
                                </Space>
                              </Flex>

                              <Divider style={{ margin: '10px 0' }} />
                              <Space align="baseline">
                                <Text className="course-price-current">
                                  <DollarOutlined style={{ marginRight: 4 }} />
                                  {formatCurrency(+course.pricePerSession * +course.totalSessions)}
                                </Text>
                              </Space>
                              {course.registeredBy?.find(
                                (item: any) => item.userId._id == user?._id
                              ) ? (
                                <Button
                                  disabled
                                  type="primary"
                                  className="enroll-button"
                                  // icon={<PlayCircleOutlined />}
                                >
                                  Đã đăng ký
                                </Button>
                              ) : (
                                <Button
                                  type="primary"
                                  className="enroll-button"
                                  // icon={<PlayCircleOutlined />}
                                >
                                  Đăng ký
                                </Button>
                              )}
                            </Space>
                          }
                        />
                      </Card>
                    </Link>
                  </Col>
                ))}
              </Row>
            ) : (
              <Empty
                description={
                  <Title level={4} type="secondary">
                    Không tìm thấy khóa học nào phù hợp.
                  </Title>
                }
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                className="empty-course-list"
              >
                <Paragraph>Hãy thử thay đổi các tiêu chí tìm kiếm hoặc bộ lọc của bạn.</Paragraph>
                <Button
                  type="primary"
                  onClick={() => {
                    setSearchKeyword('');
                    setCategoryFilter('');
                    setSortQuery('-sort');
                    setCurrent(1);
                  }}
                >
                  Đặt lại bộ lọc
                </Button>
              </Empty>
            )}
          </div>
        </Spin>

        {/* Pagination */}
        {total > 0 && (
          <Pagination
            className="course-pagination"
            current={current}
            pageSize={pageSize}
            total={total}
            showSizeChanger
            // showTotal={(total, range) => `${range[0]} - ${range[1]} trên ${total} khóa học`}
            onChange={handlePaginationChange}
            pageSizeOptions={['8', '12', '16', '24']} // Tùy chọn pageSize
          />
        )}
      </Content>
    </Layout>
  );
};

export default CoursePage;
