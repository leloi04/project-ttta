import { TEACHER_ROLE_ID } from '@/components/context/app.constant';
import axios from 'services/axios.customize';

// Auth
const loginAPI = (username: string, password: string) => {
  const urlBackend = '/auth/login';
  return axios.post<IBackendRes<ILogin>>(urlBackend, { username, password });
};

const fetchAccountAPI = () => {
  const urlBackend = '/auth/account';
  return axios.get<IBackendRes<IFetchAccount>>(urlBackend);
};

const logoutAPI = () => {
  const urlBackend = '/auth/logout';
  return axios.post<IBackendRes<ILogin>>(urlBackend);
};

const registerAPI = (name: string, email: string, password: string, phone: string) => {
  const urlBackend = '/auth/register';
  return axios.post<IBackendRes<IRegister>>(urlBackend, {
    name,
    email,
    password,
    phone,
  });
};

// User
const getUserAPI = (query: string) => {
  const urlBackend = `/users?${query}`;
  return axios.get<IBackendRes<IModalPaginate<IUserModal>>>(urlBackend);
};

const getStudentAPI = () => {
  const urlBackend = `/users/student`;
  return axios.post<IBackendRes<IUserModal>>(urlBackend);
};

const getUserByIdAPI = (id: string) => {
  const urlBackend = `/users/${id}`;
  return axios.get<IBackendRes<IUserModal>>(urlBackend);
};

const getListTeacherAPI = () => {
  const urlBackend = `/users?role=${TEACHER_ROLE_ID}`;
  return axios.get<IBackendRes<IModalPaginate<IUserModal>>>(urlBackend);
};

const createUser = (
  name: string,
  email: string,
  password: string,
  phone: string,
  gender: string,
  role: string,
  qualification?: string,
  specialization?: string,
  children?: string[]
) => {
  const urlBackend = '/users';
  return axios.post<IBackendRes<IRegister>>(urlBackend, {
    name,
    email,
    password,
    phone,
    gender,
    role,
    specialization,
    qualification,
    children,
  });
};

const updateUserAPI = (
  _id: string,
  name: string,
  email: string,
  phone: string,
  gender?: string,
  qualification?: string,
  specialization?: string,
  avatar?: string
) => {
  const urlBackend = `/users/${_id}`;
  return axios.patch<IBackendRes<IUser>>(urlBackend, {
    name,
    email,
    phone,
    gender,
    qualification,
    specialization,
    avatar,
  });
};

const deleteUserAPI = (_id: string) => {
  const urlBackend = `/users/${_id}`;
  return axios.delete<IBackendRes<IRegister>>(urlBackend);
};

const getChildrenAPI = (children: string[]) => {
  const urlBackend = `/users/children`;
  return axios.post<IBackendRes<{ _id: string; name: string }[]>>(urlBackend, { children });
};

const updatePasswordAPI = (email: string, oldPassword: string, newPassword: string) => {
  const urlBackend = `/users/update-password`;
  return axios.post<IBackendRes<{ _id: string; name: string }[]>>(urlBackend, {
    email,
    oldPassword,
    newPassword,
  });
};

// Course
const getCoursesAPI = (query: string) => {
  const urlBackend = `/courses?${query}`;
  return axios.get<IBackendRes<IModalPaginate<ICourseModal>>>(urlBackend);
};

const getCourseByIdAPI = (id: string) => {
  const urlBackend = `/courses/${id}`;
  return axios.get<IBackendRes<ICourseModal>>(urlBackend);
};

const createCourse = (
  name: string,
  ageGroup: number,
  description: string,
  maxStudent: number,
  teacher: string[],
  pricePerSession: number,
  openMode: string,
  isOpen: boolean,
  startDate: Date,
  endDate: Date,
  thumbnail: string,
  totalSessions: number,
  detail: {
    information: string;
    program: string;
  }
) => {
  const urlBackend = '/courses';
  return axios.post<IBackendRes<ICourseModal>>(urlBackend, {
    name,
    ageGroup,
    description,
    maxStudent,
    teacher,
    pricePerSession,
    isOpen,
    startDate,
    endDate,
    thumbnail,
    totalSessions,
    detail,
    openMode,
  });
};

const updateCourseAPI = (
  _id: string,
  name: string,
  ageGroup: number,
  description: string,
  maxStudent: number,
  teacher: string[],
  pricePerSession: number,
  isOpen: boolean,
  startDate: Date,
  endDate: Date,
  thumbnail: string,
  totalSessions: number,
  detail: {
    information: string;
    program: string;
  }
) => {
  const urlBackend = `/courses/${_id}`;
  return axios.patch<IBackendRes<ICourseModal>>(urlBackend, {
    name,
    ageGroup,
    description,
    maxStudent,
    teacher,
    pricePerSession,
    isOpen,
    startDate,
    endDate,
    thumbnail,
    totalSessions,
    detail,
  });
};

const deleteCourseAPI = (_id: string) => {
  const urlBackend = `/courses/${_id}`;
  return axios.delete<IBackendRes<ICourseModal>>(urlBackend);
};

const registerCourseAPI = (courseId: string) => {
  const urlBackend = `/courses/register-course`;
  return axios.post<IBackendRes<ICourseModal>>(urlBackend, {
    courseId,
  });
};

const getRegisteredCourses = () => {
  const urlBackend = `/courses/registered-course`;
  return axios.post<
    IBackendRes<
      {
        _id: string;
        name: string;
      }[]
    >
  >(urlBackend);
};

const assignClassAPI = (classId: string, options: { courseId?: string; studentIds?: string[] }) => {
  const urlBackend = `/courses/assign-students`;
  return axios.post<IBackendRes<IAssignClass>>(urlBackend, {
    classId,
    options,
  });
};

// Class
const getClassAPI = (query: string) => {
  const urlBackend = `/class?${query}`;
  return axios.get<IBackendRes<IModalPaginate<IClass>>>(urlBackend);
};

const createClass = (
  name: string,
  code: number,
  year: number,
  isOpen: boolean,
  description: string,
  studyMethod: string,
  courseId: string,
  curriculumId: string,
  totalStudent: number
) => {
  const urlBackend = '/class';
  return axios.post<IBackendRes<IClass>>(urlBackend, {
    name,
    code,
    year,
    isOpen,
    description,
    studyMethod,
    courseId,
    curriculumId,
    totalStudent,
  });
};

const updateClassAPI = (
  _id: string,
  name: string,
  code: number,
  year: number,
  isOpen: boolean,
  description: string,
  studyMethod: string,
  courseId: string,
  curriculumId: string,
  totalStudent: number
) => {
  const urlBackend = `/class/${_id}`;
  return axios.patch<IBackendRes<IClass>>(urlBackend, {
    name,
    code,
    year,
    isOpen,
    description,
    studyMethod,
    courseId,
    curriculumId,
    totalStudent,
  });
};

const deleteClassAPI = (_id: string) => {
  const urlBackend = `/class/${_id}`;
  return axios.delete<IBackendRes<IClass>>(urlBackend);
};

const fetchClassOfTeacherAPI = () => {
  const urlBackend = `/class/teacher-in-class`;
  return axios.post<IBackendRes<{ _id: string; name: string; description: string }[]>>(urlBackend);
};

const fetchClassOfStudentAPI = (id: string) => {
  const urlBackend = `/class/student-in-class`;
  return axios.post<IBackendRes<{ _id: string; name: string; description: string }[]>>(urlBackend, {
    id,
  });
};

const getClassByIdAPI = (_id: string) => {
  const urlBackend = `/class/${_id}`;
  return axios.get<IBackendRes<IClass>>(urlBackend);
};
// Curriculum
const getCurriculumAPI = (query: string) => {
  const urlBackend = `/curriculum?${query}`;
  return axios.get<IBackendRes<IModalPaginate<ICurriculum>>>(urlBackend);
};

const createCurriculumAPI = (name: string, description: string, fileUrl: string) => {
  const urlBackend = `/curriculum`;
  return axios.post<IBackendRes<ICurriculum>>(urlBackend, {
    name,
    description,
    fileUrl,
  });
};

const updateCurriculumAPI = (_id: string, name: string, description: string, fileUrl: string) => {
  const urlBackend = `/curriculum/${_id}`;
  return axios.patch<IBackendRes<ICurriculum>>(urlBackend, {
    name,
    description,
    fileUrl,
  });
};

const deleteCurriculumAPI = (_id: string) => {
  const urlBackend = `/curriculum/${_id}`;
  return axios.delete<IBackendRes<ICurriculum>>(urlBackend);
};

// File
const updateFileAPI = (fileImg: any, folder: string) => {
  const bodyFormData = new FormData();
  bodyFormData.append('fileUpload', fileImg);
  return axios<
    IBackendRes<{
      fileUpload: string;
    }>
  >({
    method: 'post',
    url: '/files/upload',
    data: bodyFormData,
    headers: {
      'Content-Type': 'multipart/formdata',
      folder_type: folder,
    },
  });
};

// Class Schedule
const getClassScheduleAPI = (query: string) => {
  const urlBackend = `/class-schedule?${query}`;
  return axios.get<IBackendRes<IModalPaginate<ISchedule>>>(urlBackend);
};

const createClassSchedule = (
  classId: string,
  daysOfWeek: string[],
  startTime: string,
  endTime: string,
  fromDate: string,
  toDate: string,
  studyMethod: string
) => {
  const urlBackend = `/class-schedule`;
  return axios.post<IBackendRes<IModalPaginate<ISchedule>>>(urlBackend, {
    classId,
    daysOfWeek,
    startTime,
    endTime,
    fromDate,
    toDate,
    studyMethod,
  });
};

const updateClassSchedule = (
  id: string,
  classId: string,
  startTime: string,
  endTime: string,
  date: string,
  studyMethod: string
) => {
  const urlBackend = `/class-schedule/${id}`;
  return axios.patch<IBackendRes<ISchedule>>(urlBackend, {
    classId,
    startTime,
    endTime,
    date,
    studyMethod,
  });
};

const deleteClassScheduleAPI = (_id: string) => {
  const urlBackend = `/class-schedule/${_id}`;
  return axios.delete<IBackendRes<ISchedule>>(urlBackend);
};

const getScheduleUserAPI = (id?: string) => {
  const urlBackend = id
    ? `/class-schedule/schedule-student?idChildren=${id}`
    : `/class-schedule/schedule-student`;
  return axios.post<IBackendRes<IScheduleUser[]>>(urlBackend);
};

const getScheduleTeacherAPI = () => {
  const urlBackend = `/class-schedule/schedule-teacher`;
  return axios.post<IBackendRes<IScheduleUser[]>>(urlBackend);
};

const getLessonsOfMonthAPI = (id: string) => {
  const urlBackend = `/class-schedule/acount-lesson-month/${id}`;
  return axios.post<IBackendRes<{ month: number; count: number }[]>>(urlBackend);
};

// Voucher
const getVoucherAPI = (query: string) => {
  const urlBackend = `/voucher?${query}`;
  return axios.get<IBackendRes<IModalPaginate<IVoucher>>>(urlBackend);
};

const createVoucherAPI = (
  code: string,
  type: string,
  value: number,
  description: string,
  validFrom: string,
  validUntil: string,
  maxUsage: number,
  appliedToStudent: string[],
  appliedToCourse: string[],
  isActive: boolean
) => {
  const urlBackend = `/voucher`;
  return axios.post<IBackendRes<IModalPaginate<IVoucher>>>(urlBackend, {
    code,
    type,
    value,
    description,
    validFrom,
    validUntil,
    maxUsage,
    appliedToStudent,
    appliedToCourse,
    isActive,
  });
};

const updateVoucherAPI = (
  _id: string,
  code: string,
  type: string,
  value: number,
  description: string,
  validFrom: string,
  validUntil: string,
  maxUsage: number,
  appliedToStudent: string[],
  appliedToCourse: string[],
  isActive: boolean
) => {
  const urlBackend = `/voucher/${_id}`;
  return axios.patch<IBackendRes<IVoucher>>(urlBackend, {
    code,
    type,
    value,
    description,
    validFrom,
    validUntil,
    maxUsage,
    appliedToStudent,
    appliedToCourse,
    isActive,
  });
};

const deleteVoucherAPI = (_id: string) => {
  const urlBackend = `/voucher/${_id}`;
  return axios.delete<IBackendRes<IVoucher>>(urlBackend);
};

// Tuition
const getTuitionUSerAPI = (id?: string) => {
  const urlBackend = id ? `/tuition/cost?idChildren=${id}` : `/tuition/cost`;
  return axios.post<IBackendRes<ITuition>>(urlBackend);
};

// Attendance
const fetchAttendanceOfClassAPI = (idClass: string) => {
  const urlBackend = `/attendance/attendance-of-class`;
  return axios.post<IBackendRes<IAttendance[]>>(urlBackend, { idClass });
};

const createAttendanceAPI = (
  classId: string,
  date: string,
  studentAttendInfo: AttendanceRecord[]
) => {
  const urlBackend = `/attendance`;
  return axios.post<IBackendRes<IAttendance[]>>(urlBackend, { classId, date, studentAttendInfo });
};

const updateAttendanceAPI = (
  id: string,
  classId: string,
  date: string,
  studentAttendInfo: AttendanceRecord[]
) => {
  const urlBackend = `/attendance/${id}`;
  return axios.patch<IBackendRes<IAttendance[]>>(urlBackend, { classId, date, studentAttendInfo });
};

const absentOfStudentAPI = (userId: string, classId: string[]) => {
  const urlBackend = `/attendance/absent`;
  return axios.post<IBackendRes<{ classId: string; absentLength: number }[]>>(urlBackend, {
    userId,
    classId,
  });
};

// Payment
const createPaymentAPI = (tuitionId: string, amount: number, voucherId?: string) => {
  const urlBackend = `/payment`;
  return axios.post<IBackendRes<IPayment>>(urlBackend, { tuitionId, amount, voucherId });
};

const getPaymentAPI = (query: string) => {
  const urlBackend = `/payment?${query}`;
  return axios.get<IBackendRes<IModalPaginate<IPayment>>>(urlBackend);
};

const updatePaymentAPI = (
  _id: string,
  code: string,
  type: string,
  value: number,
  description: string,
  validFrom: string,
  validUntil: string,
  maxUsage: number,
  appliedToStudent: string[],
  appliedToCourse: string[],
  isActive: boolean
) => {
  const urlBackend = `/voucher/${_id}`;
  return axios.patch<IBackendRes<IVoucher>>(urlBackend, {
    code,
    type,
    value,
    description,
    validFrom,
    validUntil,
    maxUsage,
    appliedToStudent,
    appliedToCourse,
    isActive,
  });
};

const deletePaymentAPI = (_id: string) => {
  const urlBackend = `/voucher/${_id}`;
  return axios.delete<IBackendRes<IVoucher>>(urlBackend);
};

// Slider and Popup
const getSliderAPI = () => {
  const urlBackend = `/course-ad?type=SLIDER`;
  return axios.get<IBackendRes<IModalPaginate<ICourseAd>>>(urlBackend);
};

const getPopupAPI = () => {
  const urlBackend = `/course-ad?type=POPUP`;
  return axios.get<IBackendRes<IModalPaginate<ICourseAd>>>(urlBackend);
};

const getCourseAdAPI = (query: string) => {
  const urlBackend = `/course-ad?${query}`;
  return axios.get<IBackendRes<IModalPaginate<ICourseAd>>>(urlBackend);
};

const createCourseAdAPI = (
  title: string,
  description: string,
  imageUrl: string,
  type: string,
  targetCourseId: string,
  startDate: string,
  endDate: string
) => {
  const urlBackend = `/course-ad`;
  return axios.post<IBackendRes<ICourseAd>>(urlBackend, {
    title,
    description,
    imageUrl,
    type,
    targetCourseId,
    startDate,
    endDate,
  });
};

export {
  loginAPI,
  fetchAccountAPI,
  logoutAPI,
  // User
  getStudentAPI,
  getUserAPI,
  getUserByIdAPI,
  createUser,
  updateUserAPI,
  deleteUserAPI,
  registerAPI,
  getChildrenAPI,
  updatePasswordAPI,
  // Course
  getCoursesAPI,
  getListTeacherAPI,
  updateFileAPI,
  createCourse,
  getCourseByIdAPI,
  updateCourseAPI,
  deleteCourseAPI,
  registerCourseAPI,
  getRegisteredCourses,
  assignClassAPI,
  // Class
  getClassAPI,
  getCurriculumAPI,
  createClass,
  updateClassAPI,
  deleteClassAPI,
  createCurriculumAPI,
  updateCurriculumAPI,
  deleteCurriculumAPI,
  getClassByIdAPI,
  fetchClassOfStudentAPI,
  // Class Schedule
  getClassScheduleAPI,
  createClassSchedule,
  updateClassSchedule,
  deleteClassScheduleAPI,
  getScheduleUserAPI,
  getLessonsOfMonthAPI,
  getScheduleTeacherAPI,
  fetchClassOfTeacherAPI,
  // Voucher
  getVoucherAPI,
  createVoucherAPI,
  updateVoucherAPI,
  deleteVoucherAPI,
  // Tuition
  getTuitionUSerAPI,
  // Attendance
  fetchAttendanceOfClassAPI,
  createAttendanceAPI,
  updateAttendanceAPI,
  absentOfStudentAPI,
  // Payment
  createPaymentAPI,
  getPaymentAPI,
  // Slider and Popup
  getPopupAPI,
  getSliderAPI,
  getCourseAdAPI,
  createCourseAdAPI,
};
