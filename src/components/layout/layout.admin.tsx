import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {
  BarcodeOutlined,
  BookOutlined,
  DashboardOutlined,
  FileWordOutlined,
  HomeOutlined,
  IdcardOutlined,
  InsertRowAboveOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  MessageOutlined,
  TableOutlined,
  UsergroupAddOutlined,
} from '@ant-design/icons';
import { Button, Layout, Menu, type MenuProps } from 'antd';
import '@/styles/admin.scss';

const { Header, Sider, Content } = Layout;

const LayoutAdmin = () => {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const link = (to: string, label: string) => <Link to={to}>{label}</Link>;

  const items: MenuProps['items'] = [
    { label: link('/admin', 'Dashboard'), icon: <DashboardOutlined />, key: '/admin' },
    { label: link('/admin/user', 'Người dùng'), icon: <UsergroupAddOutlined />, key: '/admin/user' },
    {
      label: link('/admin/curriculum', 'Giáo trình'),
      icon: <BookOutlined />,
      key: '/admin/curriculum',
    },
    { label: link('/admin/courses', 'Khóa học'), icon: <FileWordOutlined />, key: '/admin/courses' },
    { label: link('/admin/class', 'Lớp học'), icon: <HomeOutlined />, key: '/admin/class' },
    { label: link('/admin/roles', 'Vai trò'), icon: <IdcardOutlined />, key: '/admin/roles' },
    {
      label: link('/admin/permissions', 'Phân quyền'),
      icon: <TableOutlined />,
      key: '/admin/permissions',
    },
    {
      label: link('/admin/class-schedule', 'Lịch lớp'),
      icon: <InsertRowAboveOutlined />,
      key: '/admin/class-schedule',
    },
    { label: link('/admin/voucher', 'Voucher'), icon: <BarcodeOutlined />, key: '/admin/voucher' },
    {
      label: link('/admin/course-ad', 'Slider & Popup'),
      icon: <MessageOutlined />,
      key: '/admin/course-ad',
    },
  ];

  return (
    <Layout className="admin-layout">
      <Sider collapsible collapsed={collapsed} trigger={null} className="admin-sider" width={260}>
        <div className="admin-brand">
          <span>LDN</span>
          {!collapsed && (
            <div>
              <strong>Admin Center</strong>
              <small>Quản lý vận hành</small>
            </div>
          )}
        </div>
        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          items={items}
          className="admin-menu"
        />
      </Sider>

      <Layout className="admin-main">
        <Header className="admin-header">
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            className="collapse-button"
          />
          <div>
            <strong>LDN English Center</strong>
            <span>Quản trị hệ thống đào tạo</span>
          </div>
        </Header>

        <Content className="admin-content">
          <div className="admin-page-surface">
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default LayoutAdmin;
