import { getCoursesAPI, getListTeacherAPI, getPopupAPI, getSliderAPI } from '@/services/api';
import { ArrowRight, Award, BookOpen, ChevronLeft, ChevronRight, Users } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import 'styles/home.scss';
import AnnouncementModal from './popup';

const HomePage = () => {
  const [currentNewsSlide, setCurrentNewsSlide] = useState(0);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [dataSlide, setDataSlide] = useState<ICourseAd[]>([]);
  const [dataCourse, setDataCourse] = useState<ICourseModal[]>([]);
  const [dataTeacher, setDataTeacher] = useState<IUserModal[]>([]);
  const navigation = useNavigate();

  useEffect(() => {
    const fetchDataSlide = async () => {
      const dataSlide = await getSliderAPI();
      if (dataSlide.data) {
        setDataSlide(dataSlide.data.result);
      }

      const dataCourse = await getCoursesAPI('pageSize=8&current=1&sort=-createdAt');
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
        const popup = dataPopup.data.result.find(item => item.isActive === true);
        if (popup) {
          setTimeout(() => setIsModalVisible(true), 2000);
        }
      }
    };

    fetchDataPopup();
  }, []);

  const nextSlide = () => {
    setCurrentNewsSlide(prev => (prev + 1) % dataSlide.length);
  };

  const prevSlide = () => {
    setCurrentNewsSlide(prev => (prev - 1 + dataSlide.length) % dataSlide.length);
  };

  return (
    <>
      <main className="homepage">
        <section className="home-hero">
          <div className="home-hero-bg">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1800&q=85"
              alt="Học viên học tiếng Anh theo nhóm"
            />
          </div>
          <div className="container home-hero-content">
            <div className="hero-copy">
              <span className="eyebrow">LDN English Center</span>
              <h1>Tiếng Anh thực chiến cho học tập, công việc và tương lai.</h1>
              <p>
                Lộ trình rõ ràng, lớp học nhỏ, giáo viên theo sát từng học viên. Bắt đầu từ
                nền tảng đúng và tiến bộ bằng kết quả đo được.
              </p>
              <div className="hero-actions">
                <button onClick={() => navigation('/courses')} className="primary-action">
                  Khám phá khóa học <ArrowRight size={18} />
                </button>
                <button onClick={() => navigation('/#home-contact')} className="secondary-action">
                  Đăng ký tư vấn
                </button>
              </div>
            </div>
            <div className="hero-proof">
              <div>
                <strong>1.200+</strong>
                <span>học viên đã theo học</span>
              </div>
              <div>
                <strong>92%</strong>
                <span>duy trì tiến bộ sau 8 tuần</span>
              </div>
              <div>
                <strong>15+</strong>
                <span>giáo viên & trợ giảng</span>
              </div>
            </div>
          </div>
        </section>

        {dataSlide.length > 0 && (
          <section className="section news-section">
            <div className="section-heading-row container">
              <div>
                <span className="eyebrow">Thông báo</span>
                <h2>Tin mới từ trung tâm</h2>
              </div>
              {dataSlide.length > 1 && (
                <div className="slider-controls">
                  <button onClick={prevSlide} aria-label="Tin trước">
                    <ChevronLeft size={20} />
                  </button>
                  <button onClick={nextSlide} aria-label="Tin tiếp theo">
                    <ChevronRight size={20} />
                  </button>
                </div>
              )}
            </div>
            <div className="news-slider container">
              <div
                className="slider-track"
                style={{ transform: `translateX(-${currentNewsSlide * 100}%)` }}
              >
                {dataSlide.map(slide => (
                  <article key={slide._id} className="slider-item">
                    <img
                      src={`${import.meta.env.VITE_BACKEND_URL}/images/sliders/${slide.imageUrl}`}
                      alt={slide.title}
                    />
                    <div className="info-slider">
                      <span>Ưu đãi & khai giảng</span>
                      <h3>{slide.title}</h3>
                      <p>{slide.description}</p>
                      <button onClick={() => navigation(`/courses/${slide.targetCourseId}`)}>
                        Xem chi tiết
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <section id="home-courses" className="section courses-section">
          <div className="section-heading-row container">
            <div>
              <span className="eyebrow">Lộ trình học</span>
              <h2>Khóa học nổi bật</h2>
            </div>
            <button className="text-action" onClick={() => navigation('/courses')}>
              Xem tất cả <ArrowRight size={17} />
            </button>
          </div>
          <div className="course-card-container container">
            {dataCourse.slice(0, 8).map(course => (
              <article className="course-card" key={course._id}>
                <img
                  src={`${import.meta.env.VITE_BACKEND_URL}/images/courses/${course.thumbnail}`}
                  alt={course.name}
                />
                <div className="card-content">
                  <span>
                    <BookOpen size={15} /> {course.totalSessions} buổi
                  </span>
                  <h3>{course.name}</h3>
                  <p>{course.description}</p>
                  <button onClick={() => navigation(`/courses/${course._id}`)}>
                    Tìm hiểu thêm
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="home-teachers" className="section teachers-section">
          <div className="section-heading-row container">
            <div>
              <span className="eyebrow">Đội ngũ</span>
              <h2>Giáo viên đồng hành sát sao</h2>
            </div>
          </div>
          <div className="teacher-card-container container">
            {dataTeacher.slice(0, 6).map(teacher => (
              <article className="teacher-card" key={teacher._id}>
                <img
                  src={`${import.meta.env.VITE_BACKEND_URL}/images/avatar/${teacher.avatar}`}
                  alt={teacher.name}
                />
                <div>
                  <h3>{teacher.name}</h3>
                  <p className="expertise">{teacher.qualification}</p>
                  <p>{teacher.specialization}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section promise-section">
          <div className="container promise-grid">
            <div>
              <Award size={30} />
              <h3>Đầu vào rõ năng lực</h3>
              <p>Kiểm tra trình độ và tư vấn lộ trình trước khi xếp lớp.</p>
            </div>
            <div>
              <Users size={30} />
              <h3>Lớp học nhỏ</h3>
              <p>Giáo viên dễ theo sát lỗi phát âm, bài tập và tiến độ từng học viên.</p>
            </div>
            <div>
              <BookOpen size={30} />
              <h3>Theo dõi sau buổi học</h3>
              <p>Lịch học, học phí và điểm danh được quản lý ngay trong hệ thống.</p>
            </div>
          </div>
        </section>

        <section id="home-contact" className="contact-form-section-custom">
          <div className="container contact-grid">
            <div className="contact-form-wrapper">
              <span className="eyebrow">Tư vấn miễn phí</span>
              <h2>Chọn đúng khóa học ngay từ đầu</h2>
              <form className="consultation-form">
                <input type="text" placeholder="Họ và tên" className="form-input" />
                <input type="tel" placeholder="Số điện thoại" className="form-input" />
                <input type="email" placeholder="Email (không bắt buộc)" className="form-input" />
                <textarea
                  placeholder="Bạn muốn cải thiện kỹ năng nào?"
                  rows={4}
                  className="form-textarea"
                />
                <button type="submit" className="submit-button-custom">
                  Gửi thông tin tư vấn
                </button>
              </form>
            </div>
            <div className="contact-image-wrapper">
              <img
                src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=85"
                alt="Lớp học tiếng Anh tại trung tâm"
                className="consultation-image"
              />
            </div>
          </div>
        </section>
      </main>

      <AnnouncementModal
        isVisible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        title="Thông báo quan trọng"
        content={
          <>
            Chào mừng bạn đến với LDN English Center.
            <br />
            Hãy khám phá các khóa học mới và chọn lộ trình phù hợp với mục tiêu của bạn.
          </>
        }
        imageUrl="http://localhost:8081/images/popup/OIP-1751621721080.jpg"
        buttonText="Tôi đã hiểu"
      />
    </>
  );
};

export default HomePage;
