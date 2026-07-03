import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './layout';
import './styles/global.scss';
import HomePage from './pages/home';
import LoginPage from './pages/clients/auth/login';
import RegisterPage from './pages/clients/auth/register';
import { App, ConfigProvider } from 'antd';
import { AppProvider } from 'components/context/app.context';
import LayoutAdmin from './components/layout/layout.admin';
import ProtectedRoute from './components/auth/auth';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import TableUser from './pages/admin/manage.user';
import ManageUserPage from './pages/admin/manage.user';
import enUS from 'antd/locale/en_US';
import ManageCurriculumPage from './pages/admin/manage.curriculum';
import ManageCoursePage from './pages/admin/manage.course';
import ManageClassPage from './pages/admin/manage.class';
import { Provider } from '@/components/ui/provider';
import CoursePage from './pages/clients/course';
import CourseDetailPage from './pages/clients/course/course.detail';
import ManageSchedulePage from './pages/admin/manage.schedule';
import ManageVoucherPage from './pages/admin/manage.voucher';
import TuitionCheckout from './pages/clients/tuition';
import SchedulePage from './pages/clients/schedule';
import AttendancePage from './pages/clients/attendance';
import DashboardPage from './pages/admin/dashboard';
import AboutPage from './pages/clients/about';
import SalaryPage from './pages/clients/salary';
import ManageCourseAdPage from './pages/admin/manage.course-ad';

let router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: '/courses',
        children: [
          { index: true, element: <CoursePage /> },
          {
            path: ':id',
            element: <CourseDetailPage />,
          },
        ],
      },
      {
        path: '/tuition',
        element: <TuitionCheckout />,
      },
      {
        path: '/class-schedule',
        element: <SchedulePage />,
      },
      {
        path: '/about',
        element: <AboutPage />,
      },
      {
        path: '/attendance',
        element: <AttendancePage />,
      },
      {
        path: '/salary',
        element: <SalaryPage />,
      },
    ],
  },
  {
    path: 'admin',
    element: (
      <ProtectedRoute>
        <LayoutAdmin />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: (
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'user',
        element: (
          <ProtectedRoute>
            <ManageUserPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'curriculum',
        element: (
          <ProtectedRoute>
            <ManageCurriculumPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'courses',
        element: (
          <ProtectedRoute>
            <ManageCoursePage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'class',
        element: (
          <ProtectedRoute>
            <ManageClassPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'roles',
        element: (
          <ProtectedRoute>
            <></>
          </ProtectedRoute>
        ),
      },
      {
        path: 'permissions',
        element: (
          <ProtectedRoute>
            <></>
          </ProtectedRoute>
        ),
      },
      {
        path: 'class-schedule',
        element: (
          <ProtectedRoute>
            <ManageSchedulePage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'voucher',
        element: (
          <ProtectedRoute>
            <ManageVoucherPage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'course-ad',
        element: (
          <ProtectedRoute>
            <ManageCourseAdPage />
          </ProtectedRoute>
        ),
      },
    ],
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider>
      <App>
        <AppProvider>
          <ConfigProvider
            locale={enUS}
            theme={{
              token: {
                colorPrimary: '#0f766e',
                colorInfo: '#2563eb',
                colorSuccess: '#16a34a',
                colorWarning: '#f59e0b',
                colorError: '#dc2626',
                colorText: '#10201f',
                colorTextSecondary: '#64748b',
                colorBorder: '#dce7e4',
                colorBgLayout: '#f6f8f7',
                borderRadius: 8,
                fontFamily: 'Inter, Segoe UI, sans-serif',
              },
              components: {
                Button: {
                  controlHeight: 38,
                  fontWeight: 700,
                },
                Card: {
                  borderRadiusLG: 12,
                },
                Table: {
                  headerBg: '#f3faf8',
                  headerColor: '#10201f',
                },
              },
            }}
          >
            <RouterProvider router={router} />
          </ConfigProvider>
        </AppProvider>
      </App>
    </Provider>
  </StrictMode>
);
