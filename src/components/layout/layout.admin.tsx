import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {
  UserOutlined,
  BookOutlined,
  ShoppingCartOutlined,
  DashboardOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  UsergroupAddOutlined,
} from '@ant-design/icons';
import { Button, Layout, Menu, theme, type MenuProps } from 'antd';

const { Header, Sider, Content } = Layout;

const LayoutAdmin = () => {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  const menuItemStyle = {
    color: 'white',
    textDecoration: 'none',
  };

  const items: MenuProps['items'] = [
    {
      label: (
        <Link style={menuItemStyle} to="/admin">
          Dashboard
        </Link>
      ),
      icon: <DashboardOutlined />,
      key: '/admin',
    },
    {
      label: (
        <Link style={menuItemStyle} to="/admin/user">
          Manage Users
        </Link>
      ),
      icon: <UsergroupAddOutlined />,
      key: '/admin/user',
    },
    {
      label: (
        <Link style={menuItemStyle} to="/admin/curriculum">
          Manage Curriculum
        </Link>
      ),
      icon: <BookOutlined />,
      key: '/admin/curriculum',
    },
    {
      label: (
        <Link style={menuItemStyle} to="/admin/courses">
          Manage Courses
        </Link>
      ),
      icon: <BookOutlined />,
      key: '/admin/courses',
    },
    {
      label: (
        <Link style={menuItemStyle} to="/admin/class">
          Manage Class
        </Link>
      ),
      icon: <ShoppingCartOutlined />,
      key: '/admin/class',
    },
    {
      label: (
        <Link style={menuItemStyle} to="/admin/roles">
          Manage Roles
        </Link>
      ),
      icon: <BookOutlined />,
      key: '/admin/roles',
    },
    {
      label: (
        <Link style={menuItemStyle} to="/admin/permissions">
          Manage Permissions
        </Link>
      ),
      icon: <BookOutlined />,
      key: '/admin/permissions',
    },
    {
      label: (
        <Link style={menuItemStyle} to="/admin/class-schedule">
          Manage Class Schedule
        </Link>
      ),
      icon: <BookOutlined />,
      key: '/admin/class-schedule',
    },
    {
      label: (
        <Link style={menuItemStyle} to="/admin/voucher">
          Manage Voucher
        </Link>
      ),
      icon: <BookOutlined />,
      key: '/admin/voucher',
    },
    {
      label: (
        <Link style={menuItemStyle} to="/admin/payment">
          Manage Payment
        </Link>
      ),
      icon: <BookOutlined />,
      key: '/admin/payment',
    },
    {
      label: (
        <Link style={menuItemStyle} to="/admin/course-ad">
          Manage Slider and Popup
        </Link>
      ),
      icon: <BookOutlined />,
      key: '/admin/course-ad',
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        collapsible
        collapsed={collapsed}
        trigger={null}
        style={{ backgroundColor: '#3f51b5', transition: 'all 0.3s' }}
      >
        <div
          style={{
            color: 'white',
            textAlign: 'center',
            padding: '20px 0',
            fontWeight: 'bold',
            fontSize: '16px',
          }}
        >
          Admin
        </div>
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={[location.pathname]}
          selectedKeys={[location.pathname]}
          items={items}
          style={{
            backgroundColor: '#3f51b5',
          }}
          inlineIndent={16}
        />
      </Sider>

      <Layout>
        <Header
          style={{
            padding: 0,
            background: colorBgContainer,
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
          }}
        >
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: '20px',
              width: 64,
              height: 64,
            }}
          />
        </Header>

        <Content style={{ margin: '20px' }}>
          <div
            style={{
              padding: 24,
              minHeight: 360,
              background: '#fff',
              borderRadius: 8,
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
            }}
          >
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default LayoutAdmin;
