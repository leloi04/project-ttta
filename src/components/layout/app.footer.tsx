// src/components/AppFooter.tsx (hoặc nơi bạn đặt component footer)
import React from 'react';
import { Layout, Row, Col, Typography, Space, Divider } from 'antd';
import {
  FacebookOutlined,
  YoutubeOutlined,
  InstagramOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
} from '@ant-design/icons';
import 'styles/footer.scss';

const { Footer } = Layout;
const { Title, Text, Link } = Typography;

const AppFooter: React.FC = () => {
  return (
    <Footer className="app-footer">
      <div className="app-footer-container">
        <Row gutter={[24, 24]} justify="space-between">
          {/* Cột 1: Logo và giới thiệu ngắn */}
          <Col xs={24} sm={24} md={8} lg={6}>
            <div className="footer-section footer-about">
              <div style={{ display: 'flex' }}>
                <img
                  src="https://otakuusamagazine.com/wp-content/uploads/2020/11/ousa_succubus_albedo-1024x576.jpg"
                  alt="Trung Tâm Anh Ngữ LDN"
                  className="footer-logo"
                />
                <Title level={4} className="footer-title">
                  Trung Tâm Anh Ngữ LDN
                </Title>
              </div>
              <Text type="secondary">
                Nâng tầm tiếng Anh của bạn với phương pháp giảng dạy hiện đại và đội ngũ giáo viên
                tận tâm.
              </Text>
              <div className="footer-social-links">
                <Link href="#" target="_blank" className="social-icon">
                  <FacebookOutlined />
                </Link>
                <Link href="#" target="_blank" className="social-icon">
                  <YoutubeOutlined />
                </Link>
                <Link href="#" target="_blank" className="social-icon">
                  <InstagramOutlined />
                </Link>
              </div>
            </div>
          </Col>

          {/* Cột 2: Khóa học */}
          <Col xs={24} sm={12} md={8} lg={6}>
            <div className="footer-section">
              <Title level={4} className="footer-title">
                Khóa học
              </Title>
              <ul className="footer-links">
                <li>
                  <Link href="/courses">Luyện thi IELTS</Link>
                </li>
                <li>
                  <Link href="/courses">Luyện thi TOEIC</Link>
                </li>
                <li>
                  <Link href="/courses">Tiếng Anh Giao Tiếp</Link>
                </li>
                <li>
                  <Link href="/courses">Tiếng Anh Doanh Nghiệp</Link>
                </li>
                <li>
                  <Link href="/courses">Tiếng Anh Trẻ Em</Link>
                </li>
              </ul>
            </div>
          </Col>

          {/* Cột 3: Liên kết nhanh */}
          <Col xs={24} sm={12} md={8} lg={6}>
            <div className="footer-section">
              <Title level={4} className="footer-title">
                Liên kết nhanh
              </Title>
              <ul className="footer-links">
                <li>
                  <Link href="/#home-blog">Blog & Tin tức</Link>
                </li>
                <li>
                  <Link href="/about">Về chúng tôi</Link>
                </li>
                <li>
                  <Link href="/#home-courses">Các khóa học</Link>
                </li>
                <li>
                  <Link href="/#home-teachers">Đội ngũ giáo viên</Link>
                </li>
                <li>
                  <Link href="/#home-contact">Liên hệ</Link>
                </li>
              </ul>
            </div>
          </Col>

          {/* Cột 4: Thông tin liên hệ */}
          <Col xs={24} sm={24} md={8} lg={6}>
            <div className="footer-section">
              <Title level={4} className="footer-title">
                Thông tin liên hệ
              </Title>
              <Space direction="vertical" size={10} className="contact-info">
                <Text>
                  <EnvironmentOutlined /> Địa chỉ: Số 123, Đường Trần Duy Hưng, TP. Hà Nội
                </Text>
                <Text>
                  <PhoneOutlined /> Điện thoại: <Link href="tel:+84987654321">0987 654 321</Link>
                </Text>
                <Text>
                  <MailOutlined /> Email:{' '}
                  <Link href="mailto:info@yourcenter.edu.vn">info@yourcenter.edu.vn</Link>
                </Text>
                <Text>Giờ làm việc: T2-T6: 8:00 - 21:00 | T7-CN: 9:00 - 18:00</Text>
              </Space>
            </div>
          </Col>
        </Row>

        <Divider className="footer-divider" />

        {/* Hàng cuối: Bản quyền */}
        <div className="footer-bottom">
          <Text type="secondary">
            &copy; {new Date().getFullYear()} Trung Tâm Anh Ngữ LDN. All rights reserved.
          </Text>
          <Text type="secondary">Designed with ❤️ by YourTeam</Text>
        </div>
      </div>
    </Footer>
  );
};

export default AppFooter;
