import { fetchAttendanceOfClassAPI, fetchClassOfTeacherAPI } from '@/services/api';
import { Button, Modal } from 'antd';
import dayjs from 'dayjs';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AttendanceDetailPage from './attendance/create.attendance';
import AttendanceUpdatePage from './attendance/update.attendance';

// --- 1. Định nghĩa kiểu dữ liệu (TypeScript Interfaces) ---
interface Attendance {
  id: string;
  date: string;
  studentAttendInfo: AttendanceRecord[];
}

const AttendancePage = () => {
  const [selectedClass, setSelectedClass] = useState<IClass | null>(null);
  const [classesData, setClassesData] = useState<IClass[]>([]);
  const [idClass, setIdClass] = useState<string>('');
  const [listAttendance, setListAttendance] = useState<Attendance[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalUpdateOpen, setIsModalUpdateOpen] = useState(false);
  const [dataAttendance, setDataAttendance] = useState<Attendance | null>(null);

  useEffect(() => {
    const getClass = async () => {
      const res = await fetchClassOfTeacherAPI();

      if (res.data) {
        setClassesData(res.data as any);
      }
    };

    getClass();
  }, []);

  useEffect(() => {
    const fetchListAttendance = async () => {
      const res = await fetchAttendanceOfClassAPI(idClass);
      if (res.data) {
        const atd = res.data.map(item => {
          return {
            id: item._id,
            date: dayjs(item.date).format('YYYY-MM-DD'),
            studentAttendInfo: item.studentAttendInfo,
          };
        });

        setListAttendance(atd as any);
      }
    };

    fetchListAttendance();
  }, [idClass]);

  const AttendanceItem: React.FC<{ record: Attendance }> = ({ record }) => {
    return (
      <li
        style={{
          backgroundColor: 'rgb(225, 233, 253)',
          borderRadius: '4px',
          marginBottom: '8px',
          padding: '10px 15px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          cursor: 'pointer',
        }}
        onClick={() => {
          setIsModalUpdateOpen(true);
          setDataAttendance(record);
        }}
      >
        <span style={{ fontWeight: 'bold' }}>Điểm danh của ngày {record.date}</span>

        <span>Sửa</span>
      </li>
    );
  };

  // Hàm xử lý khi người dùng chọn một lớp học
  const handleClassSelect = (classId: string) => {
    const foundClass = classesData.find(cls => cls._id === classId);
    setSelectedClass(foundClass || null);
  };

  return (
    <>
      <div
        style={{
          fontFamily: 'Roboto, sans-serif',
          margin: '0 auto',
          padding: '30px',
          maxWidth: '900px',
          backgroundColor: '#f4f7f6',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <h1
          style={{
            color: '#2c3e50',
            textAlign: 'center',
            marginBottom: '40px',
            fontSize: '2.5em',
            textShadow: '1px 1px 2px rgba(0,0,0,0.1)',
          }}
        >
          Quản lý Điểm danh Lớp học
        </h1>

        {/* Phần chọn lớp học */}
        <div
          style={{
            width: '100%',
            backgroundColor: '#ffffff',
            border: '1px solid #e0e0e0',
            borderRadius: '10px',
            padding: '20px',
            marginBottom: '30px',
            boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
          }}
        >
          <h2 style={{ color: '#34495e', marginTop: '0', marginBottom: '15px' }}>Chọn lớp học:</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center' }}>
            {classesData.map(cls => (
              <button
                key={cls._id}
                onClick={() => {
                  handleClassSelect(cls._id);
                  setIdClass(cls._id);
                }}
                style={{
                  backgroundColor: selectedClass?._id === cls._id ? '#3498db' : '#f0f0f0',
                  color: selectedClass?._id === cls._id ? '#ffffff' : '#333333',
                  border:
                    selectedClass?._id === cls._id ? '1px solid #2980b9' : '1px solid #cccccc',
                  borderRadius: '8px',
                  padding: '12px 25px',
                  fontSize: '1.1em',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'background-color 0.3s ease, transform 0.2s ease',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                }}
                onMouseEnter={e => {
                  if (selectedClass?._id !== cls._id) {
                    e.currentTarget.style.backgroundColor = '#e0e0e0';
                  }
                }}
                onMouseLeave={e => {
                  if (selectedClass?._id !== cls._id) {
                    e.currentTarget.style.backgroundColor = '#f0f0f0';
                  }
                }}
                onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.98)')}
                onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
              >
                {cls.name}
              </button>
            ))}
          </div>
        </div>

        {/* Phần hiển thị chi tiết điểm danh của lớp được chọn */}
        {selectedClass ? (
          <div
            style={{
              width: '100%',
              backgroundColor: '#ffffff',
              border: '1px solid #e0e0e0',
              borderRadius: '10px',
              padding: '20px',
              boxShadow: '0 4px 8px rgba(0,0,0,0.05)',
            }}
          >
            <h2
              style={{
                color: '#2c3e50',
                marginTop: '0',
                marginBottom: '10px',
                borderBottom: '2px solid #3498db',
                paddingBottom: '8px',
              }}
            >
              Điểm danh lớp: {selectedClass.name}
            </h2>
            <p style={{ color: '#555', marginBottom: '15px' }}>Mã lớp: {selectedClass.code}</p>
            <p style={{ color: '#666', fontStyle: 'italic', marginBottom: '20px' }}>
              Mô tả: {selectedClass.description}
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <h3 style={{ color: '#34495e', marginBottom: '15px' }}>
                Danh sách các ngày điểm danh:
              </h3>

              <Button onClick={() => setIsModalOpen(true)}>Tạo danh sách điểm danh</Button>
            </div>
            {listAttendance.length > 0 ? (
              <ul style={{ listStyleType: 'none', padding: '0' }}>
                {listAttendance.map((record, index) => (
                  <AttendanceItem key={index} record={record} />
                ))}
              </ul>
            ) : (
              <p
                style={{
                  color: '#8a6d3b',
                  backgroundColor: '#fffacd',
                  border: '1px solid #ffeeba',
                  borderRadius: '4px',
                  padding: '12px',
                  textAlign: 'center',
                  fontSize: '1.1em',
                  fontWeight: 'bold',
                }}
              >
                Chưa có thông tin điểm danh cho lớp này.
              </p>
            )}
          </div>
        ) : (
          <p
            style={{
              color: '#7f8c8d',
              fontSize: '1.2em',
              marginTop: '50px',
              textAlign: 'center',
              backgroundColor: '#ecf0f1',
              padding: '20px',
              borderRadius: '8px',
              border: '1px solid #bdc3c7',
            }}
          >
            Vui lòng chọn một lớp học để xem danh sách điểm danh chi tiết hoặc tạo điểm danh.
          </p>
        )}
      </div>

      <AttendanceDetailPage
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        idClass={idClass}
      />

      <AttendanceUpdatePage
        isModalUpdateOpen={isModalUpdateOpen}
        setIsModalUpdateOpen={setIsModalUpdateOpen}
        setDataAttendance={setDataAttendance}
        dataAttendance={dataAttendance}
        idClass={idClass}
      />
    </>
  );
};

export default AttendancePage;
