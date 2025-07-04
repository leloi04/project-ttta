import React, { useState } from 'react';
import { App } from 'antd'; // Keep App for message notifications
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Phone } from 'lucide-react'; // Importing icons for each field
import 'src/pages/clients/auth/register.scss'; // Ensure this SCSS file exists and is correctly named
import { registerAPI } from 'services/api'; // Assuming this path is correct

const RegisterPage: React.FC = () => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [isSubmit, setIsSubmit] = useState<boolean>(false);
  const { message } = App.useApp();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent default form submission
    setIsSubmit(true);

    // Basic client-side validation
    if (!name || !email || !password || !phone) {
      message.error('Vui lòng điền đầy đủ thông tin!');
      setIsSubmit(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      message.error('Email không đúng định dạng!');
      setIsSubmit(false);
      return;
    }

    // Phone number validation (simple check for digits)
    const phoneRegex = /^\d+$/;
    if (!phoneRegex.test(phone)) {
      message.error('Số điện thoại chỉ được chứa số!');
      setIsSubmit(false);
      return;
    }

    const res = await registerAPI(name, email, password, phone);
    if (res?.data) {
      message.success('Đăng ký tài khoản thành công! Vui lòng đăng nhập.');
      navigate('/login');
    } else {
      message.error((res as any).message || 'Đăng ký thất bại. Vui lòng thử lại.');
    }
    setIsSubmit(false);
  };

  return (
    <div className="register-page">
      <div className="background-overlay"></div> {/* Added for background effect */}
      <main className="main">
        <div className="container">
          <section className="wrapper">
            <div className="heading">
              <h2 className="text text-large">Đăng Ký Tài Khoản</h2>
              <p className="text text-normal form-description">Tạo tài khoản mới của bạn</p>
            </div>

            <form className="register-form" onSubmit={handleSubmit}>
              <div className="input-group">
                <input
                  type="text"
                  placeholder="Tên người dùng"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="input-field"
                  required
                />
              </div>

              <div className="input-group">
                <input
                  type="email"
                  placeholder="Email của bạn"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="input-field"
                  required
                />
              </div>

              <div className="input-group">
                <input
                  type="password"
                  placeholder="Mật khẩu"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="input-field"
                  required
                />
              </div>

              <div className="input-group">
                <input
                  type="tel"
                  placeholder="Số điện thoại"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="input-field"
                  required
                />
              </div>

              <button type="submit" className="register-button" disabled={isSubmit}>
                {isSubmit ? 'Đang đăng ký...' : 'Đăng ký'}
              </button>

              <div className="footer-links">
                <p>
                  Đã có tài khoản?
                  <Link to="/login" className="text text-links">
                    {' '}
                    Đăng Nhập{' '}
                  </Link>
                </p>
              </div>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
};

export default RegisterPage;
