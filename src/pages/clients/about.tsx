import React from 'react';
import { Layout, Typography, Row, Col, Card, Space, Button, Divider } from 'antd';
import {
  StarOutlined,
  TeamOutlined,
  CrownOutlined,
  SolutionOutlined,
  CheckCircleOutlined,
  RightCircleOutlined,
} from '@ant-design/icons';
import { Link } from 'react-router-dom'; // Giả định bạn dùng React Router DOM
import 'styles/about.scss'; // Import file SCSS cho trang giới thiệu

const { Content } = Layout;
const { Title, Text } = Typography;

const AboutPage = () => {
  return (
    <Layout className="about-us-layout">
      <Content className="about-us-content container">
        {/* --- 1. Banner/Hero Section --- */}
        <section className="about-hero-section">
          <Row align="middle">
            <Col xs={24} md={14}>
              <div className="hero-text-content">
                <Title level={1} className="hero-title">
                  Chào mừng đến với trung tâm anh ngữ LDN
                </Title>
                <Text className="hero-subtitle">
                  Nơi chắp cánh ước mơ ngôn ngữ và mở ra cánh cửa tương lai cho bạn.
                </Text>
                <p className="hero-description">
                  Với hơn 10 năm kinh nghiệm trong lĩnh vực đào tạo tiếng Anh, Trung tâm Anh Ngữ LDN
                  tự hào là địa chỉ uy tín, cung cấp các khóa học chất lượng cao, giúp học viên phát
                  triển toàn diện 4 kỹ năng nghe, nói, đọc, viết.
                </p>
                <Space size="large">
                  <Button type="primary" size="large" className="hero-cta-button">
                    <Link style={{ textDecoration: 'none' }} to="/courses">
                      Khám phá khóa học
                    </Link>
                  </Button>
                  <Button size="large" className="hero-cta-button secondary">
                    <Link style={{ textDecoration: 'none' }} to="/#home-contact">
                      Liên hệ tư vấn
                    </Link>
                  </Button>
                </Space>
              </div>
            </Col>
            <Col xs={24} md={10}>
              <div className="hero-image-wrapper">
                <img
                  src="https://group4n.com/wp-content/uploads/2023/11/ttt3-1.jpg" // Thay bằng ảnh banner của trung tâm bạn
                  alt="Giới thiệu trung tâm Anh Ngữ LDN"
                  className="hero-image"
                />
              </div>
            </Col>
          </Row>
        </section>

        <Divider className="section-divider" />

        {/* --- 2. Về Chúng Tôi --- */}
        <section className="about-section common-padding">
          <Title level={2} className="section-heading">
            Về <span className="highlight-text">Trung Tâm Anh Ngữ LDN</span>
          </Title>
          <Text className="section-subheading">Hành trình kiến tạo tương lai ngôn ngữ</Text>
          <Row gutter={[32, 32]} align="middle" className="section-content-row">
            <Col xs={24} md={12}>
              <p>
                Thành lập vào năm 2015, Anh Ngữ LDN ra đời với sứ mệnh "Trao quyền Anh ngữ, Mở lối
                thành công". Chúng tôi tin rằng tiếng Anh không chỉ là một ngôn ngữ mà còn là công
                cụ mạnh mẽ giúp mỗi cá nhân kết nối với thế giới, tiếp cận tri thức và vươn xa hơn
                trong sự nghiệp.
              </p>
              <p>
                Trong suốt hơn một thập kỷ, chúng tôi đã không ngừng đổi mới phương pháp giảng dạy,
                đầu tư vào cơ sở vật chất hiện đại và xây dựng đội ngũ giáo viên giàu kinh nghiệm,
                nhiệt huyết. Hàng ngàn học viên đã tự tin giao tiếp, đạt được các chứng chỉ quốc tế
                và thành công trong con đường học vấn, sự nghiệp sau khi học tập tại LDN.
              </p>
              <p>
                Chúng tôi cam kết mang đến môi trường học tập thân thiện, năng động, nơi mỗi học
                viên được khuyến khích phát huy tối đa tiềm năng của bản thân.
              </p>
            </Col>
            <Col xs={24} md={12}>
              <img
                src="https://cdn.sforum.vn/sforum/wp-content/uploads/2023/04/hinh-anh-30-4-6.jpg" // Ảnh về lịch sử/mô hình trung tâm
                alt="Lịch sử trung tâm"
                className="about-image shadow-effect"
              />
            </Col>
          </Row>
        </section>

        <Divider className="section-divider" />

        {/* --- 3. Sứ Mệnh và Tầm Nhìn --- */}
        <section className="mission-vision-section common-padding">
          <Row gutter={[32, 32]}>
            <Col xs={24} md={12}>
              <Card className="mission-card shadow-effect">
                <SolutionOutlined className="card-icon mission-icon" />
                <Title level={3} className="card-title">
                  Sứ Mệnh
                </Title>
                <Text>
                  "Trao quyền Anh ngữ, Mở lối thành công." Chúng tôi nỗ lực cung cấp nền tảng tiếng
                  Anh vững chắc, khơi dậy niềm đam mê học hỏi, giúp học viên tự tin hội nhập toàn
                  cầu.
                </Text>
              </Card>
            </Col>
            <Col xs={24} md={12}>
              <Card className="vision-card shadow-effect">
                <CrownOutlined className="card-icon vision-icon" />
                <Title level={3} className="card-title">
                  Tầm Nhìn
                </Title>
                <Text>
                  Trở thành trung tâm đào tạo Anh ngữ hàng đầu Việt Nam, được công nhận về chất
                  lượng giảng dạy xuất sắc và đóng góp tích cực vào sự phát triển ngôn ngữ của cộng
                  đồng.
                </Text>
              </Card>
            </Col>
          </Row>
        </section>

        <Divider className="section-divider" />

        {/* --- 4. Điểm Mạnh / Giá Trị Cốt Lõi --- */}
        <section className="strengths-section common-padding">
          <Title level={2} className="section-heading">
            Tại Sao Chọn <span className="highlight-text">Anh Ngữ LDN</span>?
          </Title>
          <Text className="section-subheading">
            Chúng tôi cam kết mang lại giá trị thực sự cho bạn
          </Text>
          <Row gutter={[24, 24]} className="strengths-grid">
            <Col xs={24} sm={12} lg={8}>
              <Card className="strength-card shadow-effect">
                <TeamOutlined className="strength-icon" />
                <Title level={4}>Đội Ngũ Giáo Viên Chuyên Nghiệp</Title>
                <Text>
                  100% giáo viên có chứng chỉ quốc tế (TESOL, CELTA), giàu kinh nghiệm và tận tâm.
                </Text>
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={8}>
              <Card className="strength-card shadow-effect">
                <StarOutlined className="strength-icon" />
                <Title level={4}>Phương Pháp Giảng Dạy Đổi Mới</Title>
                <Text>
                  Tập trung vào giao tiếp, thực hành, tạo môi trường học tập năng động và hiệu quả.
                </Text>
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={8}>
              <Card className="strength-card shadow-effect">
                <CheckCircleOutlined className="strength-icon" />
                <Title level={4}>Lộ Trình Học Tập Cá Nhân Hóa</Title>
                <Text>
                  Đánh giá năng lực đầu vào kỹ lưỡng, thiết kế lộ trình phù hợp với từng học viên.
                </Text>
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={8}>
              <Card className="strength-card shadow-effect">
                <SolutionOutlined className="strength-icon" />
                <Title level={4}>Cơ Sở Vật Chất Hiện Đại</Title>
                <Text>Phòng học tiện nghi, trang bị đầy đủ công nghệ hỗ trợ học tập.</Text>
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={8}>
              <Card className="strength-card shadow-effect">
                <CrownOutlined className="strength-icon" />
                <Title level={4}>Cam Kết Chất Lượng Đầu Ra</Title>
                <Text>Hỗ trợ học viên đạt mục tiêu, tự tin chinh phục các kỳ thi quốc tế.</Text>
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={8}>
              <Card className="strength-card shadow-effect">
                <TeamOutlined className="strength-icon" /> {/* Có thể thay icon khác */}
                <Title level={4}>Môi Trường Học Tập Thân Thiện</Title>
                <Text>
                  Tạo không gian thoải mái, khuyến khích sự tương tác và phát triển toàn diện.
                </Text>
              </Card>
            </Col>
          </Row>
        </section>

        <Divider className="section-divider" />

        {/* --- 5. Đội Ngũ Giáo Viên (Tóm tắt) --- */}
        <section className="teachers-summary-section common-padding">
          <Title level={2} className="section-heading">
            Đội Ngũ <span className="highlight-text">Giáo Viên Chuyên Nghiệp</span>
          </Title>
          <Text className="section-subheading">Nền tảng vững chắc cho sự thành công của bạn</Text>
          <Row gutter={[24, 24]} justify="center">
            <Col xs={24} md={8}>
              <img
                src="/images/teacher-team-1.jpg" // Ảnh giáo viên 1
                alt="Giáo viên trung tâm"
                className="teacher-image shadow-effect"
              />
              <Title level={5} className="teacher-name">
                Thầy Nguyễn Văn A
              </Title>
              <Text type="secondary" className="teacher-role">
                IELTS Senior Instructor
              </Text>
              <p className="teacher-bio-short">
                Với 8 năm kinh nghiệm giảng dạy IELTS, thầy A đã giúp hàng trăm học viên đạt band
                điểm mong muốn.
              </p>
            </Col>
            <Col xs={24} md={8}>
              <img
                src="/images/teacher-team-2.jpg" // Ảnh giáo viên 2
                alt="Giáo viên trung tâm"
                className="teacher-image shadow-effect"
              />
              <Title level={5} className="teacher-name">
                Cô Trần Thị B
              </Title>
              <Text type="secondary" className="teacher-role">
                Communication English Expert
              </Text>
              <p className="teacher-bio-short">
                Cô B nổi tiếng với phương pháp giao tiếp lôi cuốn, tạo hứng thú cho học viên.
              </p>
            </Col>
            <Col xs={24} md={8}>
              <img
                src="/images/teacher-team-3.jpg" // Ảnh giáo viên 3
                alt="Giáo viên trung tâm"
                className="teacher-image shadow-effect"
              />
              <Title level={5} className="teacher-name">
                Thầy Lê Văn C
              </Title>
              <Text type="secondary" className="teacher-role">
                Kids English Specialist
              </Text>
              <p className="teacher-bio-short">
                Thầy C mang đến những giờ học vui nhộn, giúp trẻ phát triển tiếng Anh tự nhiên.
              </p>
            </Col>
          </Row>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Button type="primary" size="large" icon={<RightCircleOutlined />}>
              <Link to="/teachers">Xem thêm về đội ngũ giáo viên</Link>
            </Button>
          </div>
        </section>

        <Divider className="section-divider" />

        {/* --- 6. Cơ Sở Vật Chất (Ví dụ 2-3 ảnh) --- */}
        <section className="facilities-section common-padding">
          <Title level={2} className="section-heading">
            Cơ Sở Vật Chất <span className="highlight-text">Hiện Đại</span>
          </Title>
          <Text className="section-subheading">Môi trường học tập lý tưởng</Text>
          <Row gutter={[24, 24]} justify="center">
            <Col xs={24} sm={12} md={8}>
              <Card
                hoverable
                cover={
                  <img
                    alt="Phòng học hiện đại"
                    src="https://anviethouse.vn/wp-content/uploads/2022/08/thiet-ke-trung-tam-ngoai-ngu-tre-em-6.jpg"
                  />
                } // Ảnh phòng học 1
                className="facility-card shadow-effect"
              >
                <Card.Meta
                  title="Phòng học thông minh"
                  description="Trang bị màn hình tương tác, hệ thống âm thanh chất lượng cao."
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Card
                hoverable
                cover={
                  <img
                    alt="Thư viện đa phương tiện"
                    src="https://toquoc.mediacdn.vn/upload/oldcinetvn/userfiles/images/thuvien1.jpg"
                  />
                } // Ảnh thư viện
                className="facility-card shadow-effect"
              >
                <Card.Meta
                  title="Thư viện & Khu tự học"
                  description="Nơi học viên có thể tra cứu tài liệu và ôn luyện độc lập."
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Card
                hoverable
                cover={
                  <img
                    alt="Khu vực chung"
                    src="https://gwdecor.com/wp-content/uploads/2023/03/2019-Yola.NTT_.02-scaled.jpg"
                  />
                } // Ảnh khu vực chung
                className="facility-card shadow-effect"
              >
                <Card.Meta
                  title="Khu vực sinh hoạt chung"
                  description="Không gian thoải mái cho học viên thư giãn và giao lưu."
                />
              </Card>
            </Col>
          </Row>
        </section>

        <Divider className="section-divider" />

        {/* --- 7. Lời Kêu Gọi Hành Động (CTA) --- */}
        <section className="cta-section common-padding">
          <Title level={2} className="cta-title">
            Sẵn sàng nâng tầm tiếng Anh của bạn?
          </Title>
          <Text className="cta-description">
            Hãy để chúng tôi đồng hành cùng bạn trên con đường chinh phục tiếng Anh.
          </Text>
          <Button type="primary" size="large" className="cta-button big">
            <Link to="/#home-contact">Đăng ký tư vấn ngay</Link>
          </Button>
        </section>
      </Content>
    </Layout>
  );
};

export default AboutPage;
