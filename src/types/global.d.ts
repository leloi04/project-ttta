import { message } from 'antd';
export {};

declare global {
  interface IBackendRes<T> {
    error: string | string[];
    message: string;
    statusCode: number | string;
    data: T;
  }

  interface IModalPaginate<T> {
    meta: {
      current: number;
      pageSize: number;
      pages: number;
      total: number;
    };
    result: T[];
  }

  interface IAssignClass {
    message: string;
    assigned: number;
  }

  interface ILogin {
    access_token: string;
    user: {
      email: string;
      phone: number | string;
      name: string;
      role: {
        _id: string;
        name: string;
      };
      avatar?: string;
      id: string;
    };
  }

  interface IRegister {
    _id: string;
    email: string;
    fullName: string;
  }

  interface IUser {
    email: string;
    phone: number | string;
    name: string;
    role: {
      _id: string;
      name: string;
    };
    children: string[];
    avatar?: string;
    _id: string;
    qualification?: string;
    specialization?: string;
    parent?: string[];
  }

  interface IFetchAccount {
    user: IUser;
  }

  interface IUserModal {
    _id: string;
    name: string;
    email: string;
    phone: string;
    gender: string;
    role: {
      _id: string;
      name: string;
    };
    avatar?: string;
    createdAt: Date;
    updatedAt: Date;
    qualification?: string;
    specialization?: string;
    children?: string[];
    parent?: string[];
  }

  interface IResponseImport {
    countSuccess: number;
    countError: number;
    detail: any;
  }

  interface IBookModal {
    _id: string;
    thumbnail: string;
    slider: string[];
    mainText: string;
    author: string;
    price: number;
    sold: number;
    quantity: number;
    category: string;
    createdAt: Date;
    updatedAt: Date;
  }

  interface ICourseModal {
    _id: string;
    name: string;
    ageGroup: number;
    description: string;
    maxStudent: number;
    teacher: {
      _id: string;
      name: string;
    };
    totalSessions: number;
    pricePerSession: number;
    openMode: string;
    isOpen?: boolean;
    registeredBy: {
      userId: {
        _id: string;
        name: string;
      };
      status: string;
    }[];
    startDate: Date;
    endDate: Date;
    createdAt: Date;
    updatedAt: Date;
    thumbnail: string;
    detail: {
      information: string;
      program: string;
    };
  }

  interface IClass {
    _id: string;
    name: string;
    code: number;
    year: number;
    isOpen: boolean;
    description: string;
    teachers?: string[];
    students?: {
      _id: string;
      name: string;
    }[];
    studyMethod: string;
    courseId: {
      _id: string;
      name: string;
      totalSessions: number;
    };
    curriculumId: {
      _id: string;
      name: string;
    };
    totalStudent: number;
    createdAt: Date;
    updatedAt: Date;
  }

  interface ICurriculum {
    _id: string;
    name: string;
    description: string;
    fileUrl: string;
    createdAt: Date;
    updatedAt: Date;
  }

  interface ISchedule {
    _id: string;
    classId: {
      _id: string;
      name: string;
    };
    date: Date;
    startTime: string;
    endTime: string;
    isCanceled: boolean;
    studyMethod: string;
  }

  interface IScheduleUser {
    month: number;
    schedule: {
      _id: string;
      classId: {
        _id: string;
        name: string;
        courseId: {
          _id: string;
          name: string;
        };
      };
      date: string;
      startTime: string;
      endTime: string;
      isCanceled: boolean;
      studyMethod: string;
    };
  }

  interface IVoucher {
    _id: string;
    code: string;
    type: string;
    value: number;
    description: string;
    validFrom: Date;
    validUntil: Date;
    usageCount: number;
    maxUsage: number;
    appliedToStudent: string[];
    appliedToCourse: string[];
    isActive: boolean;
    usageBy: string[];
  }

  interface ITuition {
    _id: string;
    studentId: string;
    courseId: ICourseModal;
    calculatedTuition: number;
    amountPaid: number;
    remaining: number;
    isFullyPaid: boolean;
    createdAt: Date;
    updatedAt: Date;
  }

  interface IAttendance {
    _id: string;
    classId: string;
    date: string;
    studentAttendInfo: {
      userId: string;
      status: string;
      reason: string;
    }[];
    createdAt: Date;
    updatedAt: Date;
  }

  interface IPayment {
    _id: string;
    tuitionId: ITuition;
    userId: {
      _id: string;
      name: string;
    };
    amount: number;
    voucherId: string;
    createdAt: Date;
    updatedAt: Date;
  }

  interface ICourseAd {
    _id: string;
    title: string;
    description: string;
    imageUrl: string;
    type: string;
    isActive: boolean;
    targetCourseId: string;
    startDate: Date;
    endDate: Date;
    createdAt: Date;
    updatedAt: Date;
  }

  interface Event {
    id: string;
    date: string;
    title: string;
    description: string;
    time: string;
    type: 'success' | 'warning' | 'error' | 'info';
  }

  interface ClassDetails {
    _id: string;
    name: string;
    description: string;
  }

  interface ScheduleDetails {
    _id: string;
    date: string;
    startTime: string;
    endTime: string;
    isCanceled: boolean;
    classId: ClassDetails;
  }

  interface IScheduleUser {
    schedule: ScheduleDetails;
  }

  interface Student {
    id: string;
    name: string;
    avatar?: string;
  }

  type AttendanceStatus = 'PRESENT' | 'ABSENT';

  interface AttendanceRecord {
    userId: string;
    status: AttendanceStatus;
    reason?: string; // Lý do vắng/đi muộn
  }

  // Data structure to be sent to API
  interface SubmitAttendanceData {
    classId: string; // ID của buổi học
    date: string; // Ngày điểm danh (YYYY-MM-DD)
    studentAttendInfo: AttendanceRecord[];
  }

  interface ClassSession {
    id: string; // ID của buổi học cụ thể
    classId: string; // ID của lớp học
    date: string; // Ngày buổi học diễn ra (YYYY-MM-DD)
    startTime: string; // VD: "09:00"
    endTime: string; // VD: "10:30"
    status: 'pending' | 'completed' | 'canceled'; // Trạng thái buổi học
    isAttended: boolean; // TRUE nếu đã điểm danh cho buổi này, FALSE nếu chưa
  }

  interface Class {
    id: string;
    name: string;
    description: string;
    instructor: string;
    startDate: string; // YYYY-MM-DD
    endDate: string; // YYYY-MM-DD
  }
}
