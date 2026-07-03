import { useEffect, useMemo, useState } from 'react';
import { Button, Card, Col, Empty, Flex, Input, Pagination, Rate, Row, Select, Spin, Tabs, Tag, Typography } from 'antd';
import type { TabsProps } from 'antd';
import { SearchOutlined, UserOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, Filter, GraduationCap } from 'lucide-react';
import 'styles/course.scss';
import { getCoursesAPI } from '@/services/api';
import { useCurrentApp } from '@/components/context/app.context';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;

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
  averageRating?: number;
  registeredBy?: { userId: { _id: string; name: string } }[];
}

const formatCurrency = (amount: number | undefined | null) => {
  if (typeof amount !== 'number') return '0 VNĐ';
  return `${amount.toLocaleString('vi-VN')} VNĐ`;
};

const CoursePage = () => {
  const { user } = useCurrentApp();
  const [current, setCurrent] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(12);
  const [total, setTotal] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [searchKeyword, setSearchKeyword] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('');
  const [sortQuery, setSortQuery] = useState<string>('-createdAt');
  const [listCourse, setListCourse] = useState<ICourseModal[]>([]);
  const [activeTabKey, setActiveTabKey] = useState<string>('all');

  const handleTabChange = (key: string) => {
    setActiveTabKey(key);
    setCurrent(1);
    setCategoryFilter(key === 'all' ? '' : `category=${key}`);
  };

  const buildQuery = useMemo(() => {
    let query = `current=${current}&pageSize=${pageSize}&populate=registeredBy.userId,teacher&fields=registeredBy.userId.name,teacher.name&isOpen=true`;

    if (searchKeyword) {
      query += `&name=${encodeURIComponent(searchKeyword)}`;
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
      if (res?.data) {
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

  const items: TabsProps['items'] = [
    { key: 'all', label: 'Tất cả' },
    { key: 'beginner', label: 'Nền tảng' },
    { key: 'intermediate', label: 'Trung cấp' },
    { key: 'advanced', label: 'Nâng cao' },
    { key: 'exam_prep', label: 'Luyện thi' },
  ];

  return (
    <div className="course-listing-layout">
      <section className="course-hero">
        <div className="container course-hero-inner">
          <div>
            <span className="course-kicker">
              <GraduationCap size={16} /> Lộ trình tiếng Anh
            </span>
            <Title level={1}>Chọn khóa học phù hợp với mục tiêu của bạn</Title>
            <Paragraph>
              Từ mất gốc, giao tiếp, TOEIC đến IELTS, mỗi khóa học được thiết kế theo năng lực
              đầu vào và mục tiêu đầu ra rõ ràng.
            </Paragraph>
          </div>
          <div className="hero-search-card">
            <Input.Search
              placeholder="Tìm IELTS, TOEIC, giao tiếp..."
              allowClear
              enterButton={
                <Button type="primary" icon={<SearchOutlined />}>
                  Tìm
                </Button>
              }
              size="large"
              onSearch={value => {
                setSearchKeyword(value.trim());
                setCurrent(1);
              }}
            />
          </div>
        </div>
      </section>

      <main className="main-content-area container">
        <div className="filter-and-sort-section">
          <Tabs items={items} onChange={handleTabChange} activeKey={activeTabKey} />
          <Flex align="center" gap={8} className="course-sort">
            <Filter size={17} />
            <Text strong>Sắp xếp:</Text>
            <Select
              value={sortQuery}
              style={{ width: 190 }}
              onChange={value => {
                setSortQuery(value);
                setCurrent(1);
              }}
            >
              <Option value="-createdAt">Mới nhất</Option>
              <Option value="pricePerSession">Giá thấp đến cao</Option>
              <Option value="-pricePerSession">Giá cao đến thấp</Option>
              <Option value="-averageRating">Đánh giá cao nhất</Option>
            </Select>
          </Flex>
        </div>

        <Spin spinning={isLoading} tip="Đang tải khóa học..." size="large">
          {listCourse.length > 0 ? (
            <Row gutter={[18, 18]}>
              {listCourse.map(course => {
                const isRegistered = course.registeredBy?.some(
                  item => item.userId._id === user?._id
                );
                return (
                  <Col key={course._id} xs={24} sm={12} lg={8} xl={6}>
                    <Link to={`/courses/${course._id}`} className="course-card-link">
                      <Card
                        className="course-list-card"
                        hoverable
                        cover={
                          <div className="course-card-image-wrapper">
                            <img
                              alt={course.name}
                              src={`${import.meta.env.VITE_BACKEND_URL}/images/courses/${course.thumbnail}`}
                            />
                          </div>
                        }
                      >
                        <div className="course-card-body">
                          <Tag color="green">Đang mở lớp</Tag>
                          <h3>{course.name}</h3>
                          <p>{course.description}</p>
                          <div className="course-meta-line">
                            <span>
                              <BookOpen size={15} /> {course.totalSessions} buổi
                            </span>
                            <span>
                              <UserOutlined /> {course.registeredBy?.length || 0}
                            </span>
                          </div>
                          <div className="course-teacher">
                            <Clock size={15} /> GV: {course.teacher?.name}
                          </div>
                          <Rate
                            allowHalf
                            defaultValue={course.averageRating || 4.5}
                            disabled
                            className="course-rating"
                          />
                          <div className="course-card-footer">
                            <strong>
                              {formatCurrency(+course.pricePerSession * +course.totalSessions)}
                            </strong>
                            <Button type="primary" disabled={isRegistered}>
                              {isRegistered ? 'Đã đăng ký' : 'Đăng ký'}
                            </Button>
                          </div>
                        </div>
                      </Card>
                    </Link>
                  </Col>
                );
              })}
            </Row>
          ) : (
            <Empty
              description={
                <Title level={4} type="secondary">
                  Không tìm thấy khóa học phù hợp.
                </Title>
              }
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              className="empty-course-list"
            >
              <Button
                type="primary"
                onClick={() => {
                  setSearchKeyword('');
                  setCategoryFilter('');
                  setSortQuery('-createdAt');
                  setActiveTabKey('all');
                  setCurrent(1);
                }}
              >
                Đặt lại bộ lọc
              </Button>
            </Empty>
          )}
        </Spin>

        {total > 0 && (
          <Pagination
            className="course-pagination"
            current={current}
            pageSize={pageSize}
            total={total}
            showSizeChanger
            showTotal={(count, range) => `${range[0]} - ${range[1]} trên ${count} khóa học`}
            onChange={(page, newPageSize) => {
              setCurrent(page);
              setPageSize(newPageSize);
            }}
            pageSizeOptions={['8', '12', '16', '24']}
          />
        )}
      </main>
    </div>
  );
};

export default CoursePage;
