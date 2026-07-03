import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import 'styles/footer.scss';

const AppFooter: React.FC = () => {
  return (
    <footer className="app-footer">
      <div className="app-footer-container">
        <div className="footer-brand">
          <div className="brand-block footer-logo-block">
            <span className="brand-mark">LDN</span>
            <span className="brand-copy">
              <strong>LDN English Center</strong>
              <small>Trung tâm tiếng Anh thực chiến</small>
            </span>
          </div>
          <p>
            Đồng hành cùng học viên xây nền tảng tiếng Anh vững chắc qua lớp học nhỏ, lộ
            trình rõ ràng và giáo viên theo sát tiến bộ.
          </p>
          <div className="footer-social-links">
            <a href="#" aria-label="Facebook">
              <Facebook size={18} />
            </a>
            <a href="#" aria-label="Youtube">
              <Youtube size={18} />
            </a>
            <a href="#" aria-label="Instagram">
              <Instagram size={18} />
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h3>Khóa học</h3>
          <Link to="/courses">IELTS Foundation</Link>
          <Link to="/courses">TOEIC 2 kỹ năng</Link>
          <Link to="/courses">Giao tiếp người đi làm</Link>
          <Link to="/courses">Tiếng Anh thiếu nhi</Link>
        </div>

        <div className="footer-section">
          <h3>Học viên</h3>
          <Link to="/class-schedule">Lịch học</Link>
          <Link to="/tuition">Học phí</Link>
          <Link to="/about">Về trung tâm</Link>
          <Link to="/#home-contact">Đăng ký tư vấn</Link>
        </div>

        <div className="footer-section footer-contact">
          <h3>Liên hệ</h3>
          <span>
            <MapPin size={17} /> 123 Trần Duy Hưng, Hà Nội
          </span>
          <span>
            <Phone size={17} /> 0987 654 321
          </span>
          <span>
            <Mail size={17} /> info@ldn-english.edu.vn
          </span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} LDN English Center. All rights reserved.</span>
        <span>Built for focused learning experiences.</span>
      </div>
    </footer>
  );
};

export default AppFooter;
