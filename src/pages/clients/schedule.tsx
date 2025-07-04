import React, { useState, useMemo, useEffect } from 'react';
import { Calendar, Badge, notification, Empty, Select } from 'antd';
import type { BadgeProps, CalendarProps } from 'antd';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import 'dayjs/locale/vi';
import localeData from 'dayjs/plugin/localeData';
import {
  ScheduleOutlined,
  InfoCircleOutlined,
  CalendarOutlined as CalendarIcon,
} from '@ant-design/icons';
import styles from 'styles/main.module.scss'; // Ensure this path is correct for CSS Modules
import {
  absentOfStudentAPI,
  fetchClassOfStudentAPI,
  fetchClassOfTeacherAPI,
  getChildrenAPI,
  getClassByIdAPI,
  getScheduleTeacherAPI,
  getScheduleUserAPI,
  getUserAPI,
} from '@/services/api';
import { useCurrentApp } from '@/components/context/app.context';
import {
  PARENT_ROLE_ID,
  STUDENT_ROLE, // This seems unused, consider removing if not needed.
  STUDENT_ROLE_ID,
  TEACHER_ROLE_ID,
  USER_ROLE_ID,
} from '@/components/context/app.constant';
import ViewAbsent from './schedule/absent.detail';

dayjs.extend(localeData);
dayjs.locale('vi'); // Set locale to Vietnamese

// Dữ liệu sự kiện giả lập (This will be populated from dataSchedule)
let mockEvents: Event[] = [];

// Assuming these interfaces are defined elsewhere or need to be defined here:
interface Event {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  description: string;
  time: string; // e.g., "08:00 - 09:30"
  type: BadgeProps['status']; // 'success' | 'error' | 'default' | 'processing' | 'warning'
}

interface IScheduleUser {
  schedule: {
    _id: string;
    date: string;
    startTime: string;
    endTime: string;
    isCanceled: boolean;
    classId: {
      name: string;
      courseId: {
        name: string;
        totalSessions: number;
      };
    };
  };
}

interface DataClassInfo {
  _id: string;
  name: string;
  totalSessions: number;
}

interface AbsentInfo {
  classId: string;
  absentLength: number;
  detail: {
    attendanceId: string;
    date: Date;
    reason: string;
  }[];
}

interface DataScheduleDisplay {
  name: string;
  totalSession: number;
  absent?: number;
  detail?: {
    attendanceId: string;
    date: Date;
    reason: string;
  }[];
}

const SchedulePage = () => {
  const { user, children } = useCurrentApp();
  const [selectedDateEvents, setSelectedDateEvents] = useState<Event[]>([]);
  const [currentSelectedDate, setCurrentSelectedDate] = useState<Dayjs | null>(dayjs());
  const [dataSchedule, setDataSchedule] = useState<IScheduleUser[]>([]);
  const [dataInfoSchedule, setDataInfoSchedule] = useState<DataScheduleDisplay[]>([]);
  const [idChildren, setIdChildren] = useState<string | undefined>(children[0]);
  const [options, setOptions] = useState<{ value: string; label: string }[]>([]);
  const [isView, setIsView] = useState<boolean>(false);
  const [viewDataDetail, setViewDataDetail] = useState<any[] | undefined>([]);

  // Memoize event data for performance
  const getListData = (value: Dayjs) => {
    const dateString = value.format('YYYY-MM-DD');
    return mockEvents.filter(event => event.date === dateString);
  };

  // Hàm xử lý khi người dùng chọn một ngày
  const onSelect: CalendarProps<Dayjs>['onSelect'] = (newValue, info) => {
    setCurrentSelectedDate(newValue);
    const eventsForSelectedDay = getListData(newValue);
    setSelectedDateEvents(eventsForSelectedDay);

    // Tùy chọn: Hiển thị thông báo nếu có sự kiện
    if (eventsForSelectedDay.length > 0) {
      notification.info({
        message: `Có ${eventsForSelectedDay.length} sự kiện vào ngày ${newValue.format('DD/MM/YYYY')}`,
        description: eventsForSelectedDay.map(e => e.title).join(', '),
        icon: <InfoCircleOutlined />,
      });
    } else {
      notification.info({
        message: `Không có sự kiện vào ngày ${newValue.format('DD/MM/YYYY')}`,
        description: 'Hãy xem các ngày khác!',
      });
    }
  };

  useEffect(() => {
    const fetchScheduleData = async () => {
      const isParentRole = user?.role._id === PARENT_ROLE_ID;
      const isTeacherRole = user?.role._id === TEACHER_ROLE_ID;
      let scheduleRes: IBackendRes<any[]>;
      let classOfUserRes: IBackendRes<any[]>;
      if (isParentRole) {
        if (!idChildren) {
          setDataSchedule([]);
          setDataInfoSchedule([]);
          mockEvents = [];
          setSelectedDateEvents([]);
          return;
        } else {
          scheduleRes = await getScheduleUserAPI(idChildren);
          classOfUserRes = await fetchClassOfStudentAPI(idChildren);
        }
      } else if (isTeacherRole) {
        scheduleRes = await getScheduleTeacherAPI();
        classOfUserRes = await fetchClassOfTeacherAPI();
      } else {
        scheduleRes = await getScheduleUserAPI(user?._id);
        classOfUserRes = await fetchClassOfStudentAPI(user?._id!);
      }

      // Process Class Info and Absent Data
      if (classOfUserRes.data) {
        const listClassIds = classOfUserRes.data.map((item: any) => item._id);
        if (listClassIds.length > 0) {
          const classDetailsPromises = listClassIds.map(async (clsId: string) => {
            const dataClass = await getClassByIdAPI(clsId);
            return {
              _id: dataClass.data._id,
              name: dataClass.data.name,
              totalSessions: dataClass.data.courseId?.totalSessions,
            } as DataClassInfo;
          });
          const resultClassDetails: DataClassInfo[] = await Promise.all(classDetailsPromises);

          if (!isTeacherRole && user?._id) {
            let absentRes: any;
            if (idChildren) {
              absentRes = await absentOfStudentAPI(idChildren, listClassIds);
            } else {
              absentRes = await absentOfStudentAPI(user._id, listClassIds);
            }
            if (absentRes?.data) {
              const dataInfoScheduleCalculated: DataScheduleDisplay[] = resultClassDetails.map(
                item => {
                  let tempAbsent = 0;
                  let detailAbsent = [] as any;
                  absentRes.data.forEach((abs: AbsentInfo) => {
                    if (item._id === abs.classId) {
                      tempAbsent = abs.absentLength;
                      detailAbsent = abs.detail;
                    }
                  });
                  return {
                    name: item.name,
                    totalSession: item.totalSessions,
                    absent: tempAbsent,
                    detail: detailAbsent,
                  };
                }
              );
              setDataInfoSchedule(dataInfoScheduleCalculated);
            }
          } else {
            // For teachers, just show total sessions
            const dataInfoScheduleCalculated: DataScheduleDisplay[] = resultClassDetails.map(
              item => ({
                name: item.name,
                totalSession: item.totalSessions,
              })
            );
            setDataInfoSchedule(dataInfoScheduleCalculated);
          }
        } else {
          setDataInfoSchedule([]); // No classes found
        }
      } else {
        setDataInfoSchedule([]);
      }

      // Process Schedule Data
      if (scheduleRes.data) {
        const dataHandle = scheduleRes.data.map((item: IScheduleUser) => ({
          id: item.schedule._id,
          date: dayjs(item.schedule.date).format('YYYY-MM-DD'),
          title: item.schedule.classId.courseId.name,
          description: item.schedule.classId.name,
          time: `${item.schedule.startTime} - ${item.schedule.endTime}`,
          type: item.schedule.isCanceled === false ? 'success' : 'error',
        })) as Event[]; // Cast to Event array

        setDataSchedule(scheduleRes.data);
        mockEvents = dataHandle;

        if (currentSelectedDate) {
          setSelectedDateEvents(getListData(currentSelectedDate));
        }
      } else {
        setDataSchedule([]);
        mockEvents = [];
        setSelectedDateEvents([]);
      }

      // Fetch Children for Parent Role
      if (isParentRole && children.length > 0) {
        const listChildrenRes = await getChildrenAPI(children);
        if (listChildrenRes.data) {
          const childOptions = listChildrenRes.data.map((item: any) => ({
            value: item._id,
            label: item.name,
          }));
          setOptions(childOptions);
          if (!idChildren && childOptions.length > 0) {
            setIdChildren(childOptions[0].value);
          } else if (idChildren && !childOptions.some(opt => opt.value === idChildren)) {
            setIdChildren(childOptions[0].value);
          }
        } else {
          setOptions([]);
          setIdChildren(undefined);
        }
      }
    };

    fetchScheduleData();
  }, [user, idChildren, children]);

  // Hàm tùy chỉnh để render nội dung ô ngày trên Calendar
  const dateCellRender = (value: Dayjs) => {
    const listData = getListData(value);
    return (
      <ul className={styles.events} style={{ padding: 0 }}>
        {listData.map(item => (
          <li key={item.id}>
            <Badge
              style={{
                display: '-webkit-box',
                WebkitLineClamp: 1,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
              status={item.type as BadgeProps['status']}
              text={item.title}
            />
          </li>
        ))}
      </ul>
    );
  };

  // Hàm xử lý khi người dùng thay đổi tháng/năm
  const onPanelChange: CalendarProps<Dayjs>['onPanelChange'] = (value, mode) => {
    // Optionally re-fetch data or update view based on panel change
    // For now, it just ensures currentSelectedDate remains the focus for event display
    setCurrentSelectedDate(value);
  };

  const handleChange = (value: string) => {
    setIdChildren(value);
  };

  return (
    <>
      <div className={styles['schedule-page']}>
        <header className={styles.header}>
          <h2>
            <ScheduleOutlined />{' '}
            {user?.role._id === STUDENT_ROLE_ID || user?.role._id === USER_ROLE_ID
              ? 'Lịch Học'
              : user?.role._id === PARENT_ROLE_ID
                ? `Lịch Học Của Con `
                : user?.role._id === TEACHER_ROLE_ID
                  ? 'Lịch Dạy của Giảng Viên'
                  : 'Lịch Biểu'}
          </h2>
          {user?.role._id === PARENT_ROLE_ID && options.length > 0 ? (
            <Select
              defaultValue={idChildren}
              value={idChildren} // Control the value with state
              style={{ width: 150 }} // Adjusted width for better look
              onChange={handleChange}
              options={options}
              placeholder="Chọn học sinh"
              disabled={options.length === 0}
            />
          ) : (
            user?.role._id === PARENT_ROLE_ID &&
            options.length === 0 && (
              <p style={{ color: styles.textLight, fontSize: '0.9em', marginBottom: 0 }}>
                Không tìm thấy học sinh nào.
              </p>
            )
          )}
          {dataInfoSchedule.length > 0 ? (
            <ul className={styles['info-list']}>
              {' '}
              {/* Apply a class for styling */}
              {user?.role._id === TEACHER_ROLE_ID
                ? dataInfoSchedule.map((item, index) => (
                    <li key={index}>
                      <span>Lớp học: {item.name}</span>
                      <span>Tổng số buổi dạy: {item.totalSession}</span>
                    </li>
                  ))
                : dataInfoSchedule.map((item, index) => (
                    <li key={index}>
                      <span>Lớp học: {item.name}</span>
                      <span>Tổng số buổi học: {item.totalSession}</span>
                      <span
                        style={{ color: item.absent && item.absent > 0 ? 'red' : styles.textDark }}
                      >
                        Số buổi nghỉ: {item.absent || 0}
                        {(item as any).detail.length > 0 ? (
                          <span
                            onClick={() => {
                              setIsView(true);
                              setViewDataDetail(item?.detail);
                              console.log({ detail: item.detail });
                            }}
                            style={{
                              marginLeft: 12,
                              cursor: 'pointer',
                              textDecoration: 'underline',
                              fontSize: '14px',
                              color: '#0EA5E9',
                            }}
                          >
                            (Chi tiết)
                          </span>
                        ) : (
                          ''
                        )}
                      </span>
                    </li>
                  ))}
            </ul>
          ) : (
            <div
              style={{
                padding: '15px 20px',
                backgroundColor: styles.cardBackground,
                borderRadius: '8px',
                border: `1px solid ${styles.borderColor}`,
              }}
            >
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="Không có thông tin lớp học nào."
                style={{ margin: '0' }}
              />
            </div>
          )}
        </header>

        <div className={styles['content-wrapper']}>
          <div className={styles['calendar-container']}>
            <Calendar
              value={currentSelectedDate || dayjs()} // Fallback to current day if null
              onSelect={onSelect}
              onPanelChange={onPanelChange}
              cellRender={dateCellRender}
              // fullscreen={false}
              locale={dayjs.localeData() as any}
            />
          </div>
          <div className={styles['event-details-card']}>
            <h3>
              <CalendarIcon />{' '}
              {user?.role._id === TEACHER_ROLE_ID ? 'Lịch dạy ngày ' : 'Lịch học ngày '}
              {currentSelectedDate?.format('DD/MM/YYYY')}
            </h3>
            {selectedDateEvents.length > 0 ? (
              <div className={styles['event-list']}>
                {selectedDateEvents.map(event => (
                  <div
                    key={event.id}
                    className={`${styles['event-item']} ${styles[event.type as any]}`}
                  >
                    <h4>{event.title}</h4>
                    <p className={styles['event-time']}>{event.time}</p>
                    <p>{event.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className={styles['empty-state']}>
                <Empty
                  image={Empty.PRESENTED_IMAGE_SIMPLE}
                  description="Không có sự kiện nào cho ngày này."
                />
              </div>
            )}
          </div>
        </div>
      </div>

      <ViewAbsent
        isView={isView}
        setIsView={setIsView}
        setViewDataDetail={setViewDataDetail}
        viewDataDetail={viewDataDetail}
      />
    </>
  );
};

export default SchedulePage;
