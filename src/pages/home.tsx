import { getCoursesAPI, getListTeacherAPI, getPopupAPI, getSliderAPI } from '@/services/api';
import { Col, Row } from 'antd';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'styles/home.scss';
import AnnouncementModal from './popup';

const HomePage = () => {
  const [currentNewsSlide, setCurrentNewsSlide] = useState(0);
  const [currentFeaturedCourseIndex, setCurrentFeaturedCourseIndex] = useState(0);
  const [currentTeacherIndex, setCurrentTeacherIndex] = useState(0);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [dataSlide, setDataSlide] = useState<ICourseAd[]>([]);
  const [dataCourse, setDataCourse] = useState<ICourseModal[]>([]);
  const [dataTeacher, setDataTeacher] = useState<IUserModal[]>([]);
  const nagivation = useNavigate();

  const CourseCard: React.FC<{ course: ICourseModal }> = ({ course }) => (
    <div className="course-card">
      <img
        src={`${import.meta.env.VITE_BACKEND_URL}/images/courses/${course.thumbnail}`}
        alt={course.name}
      />
      <div className="card-content">
        <h3>{course.name}</h3>
        <p>{course.description}</p>
        <button onClick={() => nagivation(`/courses/${course._id}`)}>Tìm hiểu thêm</button>
      </div>
    </div>
  );

  const TeacherCard: React.FC<{ teacher: IUserModal }> = ({ teacher }) => (
    <div className="teacher-card">
      <img
        src={`${import.meta.env.VITE_BACKEND_URL}/images/avatar/${teacher.avatar}`}
        alt={teacher.name}
      />
      <h3>{teacher.name}</h3>
      <p className="expertise">{teacher.qualification}</p>
      <p>{teacher.specialization}</p>
    </div>
  );

  useEffect(() => {
    const fetchDataSlide = async () => {
      const dataSlide = await getSliderAPI();
      if (dataSlide.data) {
        setDataSlide(dataSlide.data.result);
      }

      const dataCourse = await getCoursesAPI('pageSize=9&current=1&sort=-createdAt');
      if (dataCourse.data) {
        setDataCourse(dataCourse.data.result);
      }

      const dataTeacher = await getListTeacherAPI();
      if (dataTeacher.data) {
        setDataTeacher(dataTeacher.data.result);
      }
    };

    fetchDataSlide();
  }, []);

  useEffect(() => {
    const fetchDataPopup = async () => {
      const dataPopup = await getPopupAPI();
      if (dataPopup.data) {
        const popup = dataPopup.data.result.find(item => item.isActive == true);
        if (popup) {
          setTimeout(() => {
            setIsModalVisible(true);
          }, 2000);
        }
      }
    };

    fetchDataPopup();
  }, []);

  const handleCloseModal = () => {
    setIsModalVisible(false);
  };

  const visibleFeaturedCourses = 4; // Based on flex: '0 0 calc(25% - 15px)' in SCSS
  const visibleTeachers = 3; // Based on flex: '0 0 calc(33.333% - 20px)' in SCSS

  const nextSlide = () => {
    setCurrentNewsSlide(prev => (prev + 1) % dataSlide.length);
  };
  const prevSlide = () => {
    setCurrentNewsSlide(prev => (prev - 1 + dataSlide.length) % dataSlide.length);
  };

  const nextFeaturedCourse = () => {
    setCurrentFeaturedCourseIndex(prev =>
      Math.min(prev + 1, dataCourse.length - visibleFeaturedCourses)
    );
  };
  const prevFeaturedCourse = () => {
    setCurrentFeaturedCourseIndex(prev => Math.max(prev - 1, 0));
  };

  const nextTeacher = () => {
    setCurrentTeacherIndex(prev => Math.min(prev + 1, dataTeacher.length - visibleTeachers));
  };
  const prevTeacher = () => {
    setCurrentTeacherIndex(prev => Math.max(prev - 1, 0));
  };

  const SliderItem: React.FC<{ slide: ICourseAd }> = ({ slide }) => (
    <div className="slider-item">
      <img
        src={`${import.meta.env.VITE_BACKEND_URL}/images/sliders/${slide.imageUrl}`}
        alt={slide.title}
      />
      <div className="info-slider">
        <h3>{slide.title}</h3>
        <p>{slide.description}</p>
        <button onClick={() => nagivation(`/courses/${slide.targetCourseId}`)}>Xem chi tiết</button>
      </div>
    </div>
  );

  return (
    <>
      <div className="homepage">
        <section id="home-blog" className="section section-medium-bg">
          <h2 className="section-title">Bản tin mới nhất</h2>
          <div
            className="slider-container"
            style={{ transform: `translateX(-${currentNewsSlide * 100}%)` }}
          >
            {dataSlide.map(slide => (
              <SliderItem key={slide._id} slide={slide} />
            ))}
          </div>
          {dataSlide.length > 1 && (
            <div className="slider-controls">
              <button onClick={prevSlide} className="prev-button">
                &#10094;
              </button>
              <button onClick={nextSlide} className="next-button">
                &#10095;
              </button>
            </div>
          )}
        </section>

        {/* --- Slider Khóa học nổi bật (nhiều item / slide - di chuyển 1 item mỗi lần) --- */}
        <section id="home-courses" className="section section-light-bg">
          <h2 className="section-title">Khóa học nổi bật</h2>
          <div
            className="course-card-container slider-container"
            style={{
              transform: `translateX(-${currentFeaturedCourseIndex * (100 / visibleFeaturedCourses)}%)`,
              width: `${(dataCourse.length / visibleFeaturedCourses) * 100}%`,
            }}
          >
            {dataCourse.map(course => (
              <CourseCard key={course._id} course={course} />
            ))}
          </div>
          {dataCourse.length > visibleFeaturedCourses && (
            <div className="slider-controls">
              <button
                onClick={prevFeaturedCourse}
                className="prev-button"
                style={{ display: currentFeaturedCourseIndex === 0 ? 'none' : 'block' }}
              >
                &#10094;
              </button>
              <button
                onClick={nextFeaturedCourse}
                className="next-button"
                style={{
                  display:
                    currentFeaturedCourseIndex >= dataCourse.length - visibleFeaturedCourses
                      ? 'none'
                      : 'block',
                }}
              >
                &#10095;
              </button>
            </div>
          )}
        </section>

        {/* --- Slider Giáo viên giàu kinh nghiệm (nhiều item / slide - di chuyển 1 item mỗi lần) --- */}
        <section id="home-teachers" className="section section-medium-bg">
          <h2 className="section-title">Đội ngũ giáo viên giàu kinh nghiệm</h2>
          <div
            className="teacher-card-container slider-container"
            style={{
              transform: `translateX(-${currentTeacherIndex * (100 / visibleTeachers)}%)`,
              // Set width to accommodate all items if they were in a single row
              width: `${(dataTeacher.length / visibleTeachers) * 100}%`,
            }}
          >
            {dataTeacher.map(teacher => (
              <TeacherCard key={teacher._id} teacher={teacher} />
            ))}
          </div>
          {dataTeacher.length > visibleTeachers && (
            <div className="slider-controls">
              <button
                onClick={prevTeacher}
                className="prev-button"
                style={{ display: currentTeacherIndex === 0 ? 'none' : 'block' }}
              >
                &#10094;
              </button>
              <button
                onClick={nextTeacher}
                className="next-button"
                style={{
                  display:
                    currentTeacherIndex >= dataTeacher.length - visibleTeachers ? 'none' : 'block',
                }}
              >
                &#10095;
              </button>
            </div>
          )}
        </section>

        {/* --- Đăng ký để được tư vấn --- */}
        <section
          id="home-contact"
          style={{
            padding: '20px',
            backgroundColor: '#f8f9fa',
            textAlign: 'left',
            width: '100%',
            margin: '40px auto',
          }}
          className="contact-form-section-custom" // Thêm class để custom CSS dễ hơn
        >
          <Row gutter={[32, 32]} align="middle">
            {' '}
            {/* Row để chia 2 cột, căn giữa theo chiều dọc */}
            {/* Cột Form */}
            <Col xs={24} md={12}>
              <div className="contact-form-wrapper">
                <h2 className="section-title-custom">ĐĂNG KÝ TƯ VẤN KHÓA HỌC</h2>
                <form className="consultation-form">
                  <input type="text" placeholder="Họ và tên" className="form-input" />
                  <input type="tel" placeholder="Số điện thoại" className="form-input" />
                  <input
                    type="email"
                    placeholder="Địa chỉ email (không bắt buộc)"
                    className="form-input"
                  />
                  {/* Phần select box cho khóa học, bạn có thể thay bằng thẻ select hoặc Ant Design Select */}
                  {/* <select className="form-input form-select">
                  <option value="">Tiếng Anh Mầm Non (3-6 Tuổi)</option>
                  <option value="ielts">Luyện thi IELTS</option>
                  <option value="toeic">Luyện thi TOEIC</option>
                  <option value="communication">Tiếng Anh Giao Tiếp</option>
                </select> */}
                  <textarea
                    placeholder="Tin nhắn của bạn (không bắt buộc)"
                    rows={4}
                    className="form-textarea"
                  ></textarea>
                  <button type="submit" className="submit-button-custom">
                    GỬI THÔNG TIN
                  </button>
                </form>
              </div>
            </Col>
            {/* Cột Hình ảnh */}
            <Col xs={24} md={12}>
              <div className="contact-image-wrapper">
                <img
                  src="http://localhost:8081/images/default/z5847576342040_52971af8bceb0eb376277197fa1ae301-1536x1152.jpg"
                  alt="Đội ngũ tư vấn"
                  className="consultation-image"
                />
              </div>
            </Col>
          </Row>
        </section>
      </div>

      <AnnouncementModal
        isVisible={isModalVisible}
        onClose={handleCloseModal}
        title="Thông Báo Quan Trọng!"
        content={
          <>
            Chào mừng bạn đến với phiên bản cập nhật của hệ thống chúng tôi!
            <br />
            Chúng tôi đã cải thiện hiệu suất và bổ sung thêm các tính năng mới để trải nghiệm của
            bạn tốt hơn.
            <br />
            **Hãy khám phá ngay nhé!**
          </>
        }
        imageUrl="http://localhost:8081/images/popup/OIP-1751621721080.jpg"
        buttonText="Đã hiểu!"
      />
    </>
  );
};

export default HomePage;
