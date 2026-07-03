import { logoutAPI } from '@/services/api';
import { Avatar, Dropdown, Modal, Tabs, type MenuProps, type TabsProps } from 'antd';
import { useCurrentApp } from 'components/context/app.context';
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  CalendarDays,
  CreditCard,
  GraduationCap,
  LayoutDashboard,
  LogIn,
  MapPin,
  Menu,
  Phone,
  UserRound,
} from 'lucide-react';
import '@/styles/header.scss';
import { PARENT_ROLE_ID, TEACHER_ROLE_ID } from '../context/app.constant';
import UserInfo from '@/pages/clients/users/user.info';
import UserChangePassword from '@/pages/clients/users/user.repassword';

const AppHeader = () => {
  const { user, setUser, setIsAuthenticated, isAuthenticated } = useCurrentApp();
  const navigation = useNavigate();
  const [modalUpdateInfo, setModalUpdateInfo] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isTeacherRole = user?.role._id === TEACHER_ROLE_ID;
  const urlAvatar = `${import.meta.env.VITE_BACKEND_URL}/images/avatar/${user?.avatar}`;

  const handleLogout = async () => {
    const res = await logoutAPI();
    if (res.data) {
      setUser(null);
      setIsAuthenticated(false);
      localStorage.removeItem('access_token');
      navigation('/');
    }
  };

  const tabs: TabsProps['items'] = [
    {
      key: '1',
      label: 'Cập nhật thông tin',
      children: <UserInfo setModalUpdateInfo={setModalUpdateInfo} />,
    },
    {
      key: '2',
      label: 'Đổi mật khẩu',
      children: <UserChangePassword setModalUpdateInfo={setModalUpdateInfo} />,
    },
  ];

  const items: MenuProps['items'] = [
    ...(user?.role.name === 'ADMIN'
      ? [
          {
            label: <Link to="/admin">Trang quản trị</Link>,
            key: 'dashboard',
            icon: <LayoutDashboard size={16} />,
          },
        ]
      : []),
    {
      label: <span onClick={() => setModalUpdateInfo(true)}>Tài khoản của tôi</span>,
      key: 'profile',
      icon: <UserRound size={16} />,
    },
    {
      label: <span onClick={handleLogout}>Đăng xuất</span>,
      key: 'logout',
    },
  ];

  const navItems = [
    { to: '/', label: 'Trang chủ', icon: <GraduationCap size={17} /> },
    {
      to: '/class-schedule',
      label: isTeacherRole ? 'Lịch dạy' : 'Lịch học',
      icon: <CalendarDays size={17} />,
    },
    {
      to: isTeacherRole ? '/attendance' : '/courses',
      label: isTeacherRole ? 'Điểm danh' : 'Khóa học',
      icon: <BookOpen size={17} />,
    },
    { to: '/about', label: 'Về LDN', icon: <UserRound size={17} /> },
    {
      to: isTeacherRole ? '/salary' : '/tuition',
      label: isTeacherRole ? 'Lương dạy' : 'Học phí',
      icon: <CreditCard size={17} />,
      hidden: user?.role._id === PARENT_ROLE_ID && false,
    },
  ];

  return (
    <>
      <header className="english-header">
        <div className="header-shell">
          <Link to="/" className="brand-block" onClick={() => setMobileOpen(false)}>
            <span className="brand-mark">LDN</span>
            <span className="brand-copy">
              <strong>LDN English Center</strong>
              <small>Learn today. Lead tomorrow.</small>
            </span>
          </Link>

          <div className="header-meta">
            <span>
              <MapPin size={16} /> 123 Trần Duy Hưng, Hà Nội
            </span>
            <span>
              <Phone size={16} /> 0987 654 321
            </span>
          </div>

          <button
            className="mobile-menu-button"
            type="button"
            onClick={() => setMobileOpen(prev => !prev)}
            aria-label="Mở menu"
          >
            <Menu size={22} />
          </button>

          <div className="account-area">
            {isAuthenticated ? (
              <Dropdown menu={{ items }} trigger={['click']} placement="bottomRight">
                <button className="account-button" type="button">
                  <Avatar
                    size={34}
                    src={
                      !urlAvatar.includes('undefined')
                        ? urlAvatar
                        : 'http://admission.igntuonline.in/dist/img/UserImage.jpg'
                    }
                  />
                  <span>{user?.name}</span>
                </button>
              </Dropdown>
            ) : (
              <button onClick={() => navigation('/login')} className="login-button">
                <LogIn size={17} /> Đăng nhập
              </button>
            )}
          </div>
        </div>

        <nav className={`main-nav ${mobileOpen ? 'is-open' : ''}`}>
          <div className="main-nav-inner">
            {navItems
              .filter(item => !item.hidden)
              .map(item => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => (isActive ? 'active' : '')}
                >
                  {item.icon}
                  {item.label}
                </NavLink>
              ))}
          </div>
        </nav>
      </header>

      <Modal
        width={720}
        title="Quản lý tài khoản"
        footer={false}
        open={modalUpdateInfo}
        onCancel={() => setModalUpdateInfo(false)}
      >
        <Tabs defaultActiveKey="1" items={tabs} />
      </Modal>
    </>
  );
};

export default AppHeader;
