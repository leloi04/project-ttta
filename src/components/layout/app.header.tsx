import { logoutAPI } from '@/services/api';
import { ShoppingCartOutlined } from '@ant-design/icons';
import {
  Avatar,
  Badge,
  Dropdown,
  Input,
  Modal,
  Popover,
  Row,
  Tabs,
  type MenuProps,
  type TabsProps,
} from 'antd';
import { Header } from 'antd/es/layout/layout';
import { useCurrentApp } from 'components/context/app.context';
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
// import UserInfo from "@/pages/client/user/user.info";
// import UserChangePassword from "@/pages/client/user/user.repassword";
import '@/styles/header.scss';
import { PARENT_ROLE_ID, TEACHER_ROLE_ID } from '../context/app.constant';
import UserInfo from '@/pages/clients/users/user.info';
import UserChangePassword from '@/pages/clients/users/user.repassword';

const AppHeader = () => {
  const { user, setUser, setIsAuthenticated } = useCurrentApp();
  const { isAuthenticated } = useCurrentApp();
  const navigation = useNavigate();
  const urlAvatar = `${import.meta.env.VITE_BACKEND_URL}/images/avatar/${user?.avatar}`;
  // let cartCount = carts ? carts.length : 0;
  const [modalUpdateInfo, setModalUpdateInfo] = useState<boolean>(false);
  const isParentRole = user?.role._id == PARENT_ROLE_ID ? true : false;
  const isTeacherRole = user?.role._id == TEACHER_ROLE_ID ? true : false;
  const handleLogout = async () => {
    const res = await logoutAPI();
    if (res.data) {
      setUser(null);
      setIsAuthenticated(false);
      localStorage.removeItem('access_token');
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
    {
      label: <label onClick={() => setModalUpdateInfo(true)}>Quản lý tài khoản</label>,
      key: 'profile',
    },
    {
      label: <label onClick={() => handleLogout()}>Đăng xuất</label>,
      key: 'logout',
    },
  ];

  if (user?.role.name === 'ADMIN') {
    items.unshift({
      label: <Link to="/admin">Trang quản trị</Link>,
      key: 'dashboard',
    });
  }

  // const contentPopover = (
  //   <div style={{ width: '450px' }}>
  //     {carts?.map((item, index) => {
  //       return (
  //         <Row
  //           key={`index-${index}`}
  //           style={{
  //             alignItems: 'center',
  //             display: 'flex',
  //             flexWrap: 'nowrap',
  //             maxWidth: '1200px',
  //           }}
  //           gutter={[5, 5]}
  //         >
  //           <img
  //             src={`${import.meta.env.VITE_BACKEND_URL}/images/book/${item.detail.thumbnail}`}
  //             alt="image"
  //             style={{ borderRadius: 4, width: '10%', margin: '5px 5px 0 0' }}
  //           />
  //           <span style={{ margin: '0 16px 0 4px' }}>{item.detail.mainText}</span>
  //           <span style={{ marginLeft: 'auto', color: '#de3837' }}>
  //             {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(
  //               Number(item.detail.price)
  //             )}
  //           </span>
  //         </Row>
  //       );
  //     })}
  //     <button
  //       onClick={() => navigation('order')}
  //       style={{
  //         display: 'block',
  //         margin: '16px 8px 16px auto',
  //         padding: '8px 12px',
  //         cursor: 'pointer',
  //         backgroundColor: '#de3837',
  //         border: 'none',
  //         color: '#fff',
  //       }}
  //     >
  //       Xem giỏ hàng
  //     </button>
  //   </div>
  // );

  return (
    <>
      <header className="english-header">
        <div className="header-container container">
          <div className="header-top">
            <div className="logo-section">
              <img
                src="https://otakuusamagazine.com/wp-content/uploads/2020/11/ousa_succubus_albedo-1024x576.jpg"
                alt="LDNCenter Logo"
                className="logo"
              />
              <div className="brand-text">
                <span className="brand-name">LDNCenter</span>
                <span className="brand-tagline">Trung tâm tiếng Anh chất lượng cao</span>
              </div>
            </div>

            <div className="info-section">
              <div className="info-item">
                <i className="fa-solid fa-location-dot"></i>
                <span>123 Trần Duy Hưng, Hà Nội</span>
              </div>
              <div className="info-item">
                <i className="fa-solid fa-phone"></i>
                <span>(+84) 987 654 321</span>
              </div>
              <div className="action-section">
                {isAuthenticated == true ? (
                  <Dropdown menu={{ items }} trigger={['click']}>
                    <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                      {urlAvatar.includes('undefined') ? (
                        <Avatar
                          style={{ marginRight: 8 }}
                          src={
                            <img
                              src={'http://admission.igntuonline.in/dist/img/UserImage.jpg'}
                              alt="avatar"
                            />
                          }
                        />
                      ) : (
                        <Avatar
                          style={{ marginRight: 5 }}
                          src={<img src={urlAvatar} alt="avatar" />}
                        />
                      )}
                      <span style={{ color: '#fff' }}>{user?.name}</span>
                    </div>
                  </Dropdown>
                ) : (
                  <button onClick={() => navigation('/login')} className="cta-button">
                    Đăng nhập
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="header-bottom">
            <nav className="nav-menu">
              <Link to="/" className="text-decoration-none text-white">
                Trang chủ
              </Link>
              {isTeacherRole ? (
                <Link to="/class-schedule" className="text-decoration-none text-white">
                  Lịch dạy
                </Link>
              ) : (
                <Link to="/class-schedule" className="text-decoration-none text-white">
                  Lịch học
                </Link>
              )}
              {isTeacherRole ? (
                <Link to="/attendance" className="text-decoration-none text-white">
                  Điểm danh lớp học
                </Link>
              ) : (
                <Link to="/courses" className="text-decoration-none text-white">
                  Các khóa học
                </Link>
              )}
              <Link to="/about" className="text-decoration-none text-white">
                Về chúng tôi
              </Link>
              {isTeacherRole ? (
                <Link to="/salary" className="text-decoration-none text-white">
                  Lương bổng
                </Link>
              ) : (
                <Link to="/tuition" className="text-decoration-none text-white">
                  Đóng học phí
                </Link>
              )}
            </nav>
          </div>
        </div>
      </header>
      <Modal
        width={'50%'}
        title={<p>Quản lý tài khoản</p>}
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
