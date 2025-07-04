import React, { useState } from 'react';
import { App } from 'antd'; // Keep App for message notifications
import { Link, useNavigate } from 'react-router-dom';
import { User, Lock } from 'lucide-react'; // Importing icons from lucide-react
import 'src/pages/clients/auth/login.scss'; // Renamed from register.scss for clarity
import { loginAPI } from '@/services/api'; // Assuming this path is correct
import { useCurrentApp } from '@/components/context/app.context'; // Assuming this path is correct
import { ADMIN_ROLE_ID } from '@/components/context/app.constant';

const LoginPage: React.FC = () => {
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [isSubmit, setIsSubmit] = useState<boolean>(false);
  const { message } = App.useApp();
  const navigate = useNavigate();
  const { setIsAuthenticated, setUser } = useCurrentApp();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent default form submission
    setIsSubmit(true);

    // Basic validation
    if (!username || !password) {
      message.error('Vui lòng nhập đầy đủ Email và Mật khẩu!');
      setIsSubmit(false);
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(username)) {
      message.error('Email không đúng định dạng!');
      setIsSubmit(false);
      return;
    }

    const res = await loginAPI(username, password);
    if (res?.data) {
      setIsAuthenticated(true);
      setUser(res.data.user as any);
      localStorage.setItem('access_token', res.data.access_token);
      message.success(res.message);
      if (res.data.user.role._id == ADMIN_ROLE_ID) {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } else {
      setIsAuthenticated(false);
      message.error(res.message || 'Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin.');
    }
    setIsSubmit(false);
  };

  return (
    <div className="login-page">
      <div className="background-overlay"></div> {/* Added for background effect */}
      <main className="main">
        <div className="container">
          <section className="wrapper">
            <div className="heading">
              <h2 className="text text-large">Đăng nhập</h2>
              <p className="text text-normal form-description">
                Hãy điền thông tin đăng nhập bên dưới
              </p>
            </div>

            <form className="login-form" onSubmit={handleSubmit}>
              <div className="input-group">
                <input
                  type="email"
                  placeholder="Username"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  className="input-field"
                  required
                />
              </div>

              <div className="input-group">
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="input-field"
                  required
                />
              </div>

              <div className="options-group">
                <label className="remember-me">
                  <input type="checkbox" /> Remember Me
                </label>
                <Link to="/forgot-password" className="text text-links forgot-password-link">
                  Forgot Password?
                </Link>
              </div>

              <button type="submit" className="login-button" disabled={isSubmit}>
                {isSubmit ? 'Logging in...' : 'Login'}
              </button>

              <div className="footer-links">
                <p>
                  Chưa có tài khoản?
                  <Link to="/login" className="text text-links">
                    {' '}
                    Đăng Ký{' '}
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

export default LoginPage;
