import React, { useState, useEffect } from 'react';
import { Table, Radio, Input, Button, notification, Card, App, Modal } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { UserOutlined, CheckCircleOutlined, SaveOutlined } from '@ant-design/icons';
import styles from 'styles/attendance.module.scss'; // Import SCSS module
import dayjs from 'dayjs';
import { useLocation, useNavigate } from 'react-router-dom';
import { createAttendanceAPI, getClassAPI, getClassByIdAPI } from '@/services/api';

const currentAttendanceDate = dayjs().format('YYYY-MM-DD');

interface IProps {
  isModalOpen: boolean;
  setIsModalOpen: (v: boolean) => void;
  idClass: string;
}

const AttendanceDetailPage = (props: IProps) => {
  const { isModalOpen, setIsModalOpen, idClass } = props;
  const [attendanceRecords, setAttendanceRecords] = useState<Record<string, AttendanceRecord>>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [currentClassSessionId, setCurrentClassSessionId] = useState<string>('');
  const [listStudent, setListStudent] = useState<Student[]>([]);
  const { message } = App.useApp();

  // Khởi tạo trạng thái điểm danh mặc định khi component mount
  useEffect(() => {
    const initialRecords: Record<string, AttendanceRecord> = {};
    listStudent.forEach(student => {
      initialRecords[student.id] = { userId: student.id, status: 'PRESENT', reason: '' }; // Mặc định là 'present'
    });
    setAttendanceRecords(initialRecords);
  }, [listStudent]);

  useEffect(() => {
    const fetchListStudent = async () => {
      setCurrentClassSessionId(idClass);
      const res = await getClassByIdAPI(idClass);
      if (res.data) {
        const listStudent = res.data.students?.map(item => {
          return {
            id: item._id,
            name: item.name,
            avatar: 'https://api.dicebear.com/7.x/personas/svg?seed=PTD',
          };
        });
        if (listStudent) {
          setListStudent(listStudent);
        }
      }
    };

    fetchListStudent();
  }, [idClass]);

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    setAttendanceRecords(prevRecords => ({
      ...prevRecords,
      [studentId]: {
        ...prevRecords[studentId],
        status: status,
        reason: status !== 'PRESENT' ? prevRecords[studentId]?.reason || '' : '', // Xóa lý do nếu chuyển sang tham gia
      },
    }));
  };

  const handleReasonChange = (studentId: string, reason: string) => {
    setAttendanceRecords(prevRecords => ({
      ...prevRecords,
      [studentId]: {
        ...prevRecords[studentId],
        reason: reason,
      },
    }));
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleSubmitAttendance = async () => {
    setLoading(true);
    const recordsToSubmit: AttendanceRecord[] = Object.values(attendanceRecords);

    // Chuẩn bị dữ liệu để gửi đi
    const submitData: SubmitAttendanceData = {
      classId: currentClassSessionId,
      date: currentAttendanceDate,
      studentAttendInfo: recordsToSubmit,
    };

    console.log('Dữ liệu điểm danh sẽ được gửi:', submitData);

    const res = await createAttendanceAPI(
      currentClassSessionId,
      currentAttendanceDate,
      recordsToSubmit
    );
    setTimeout(() => {
      if (res.data) {
        message.success('Điểm danh cho lớp học thành công!');
      } else {
        message.error((res as any).message);
      }
      setLoading(false);
    }, 1500);
  };

  const columns: ColumnsType<Student> = [
    {
      title: 'Học sinh',
      dataIndex: 'name',
      key: 'student',
      width: '40%',
      render: (text: string, record: Student) => (
        <div className={styles['student-info']}>
          <img src={record.avatar} alt={record.name} />
          <div className={styles['student-details']}>
            <span className={styles['student-name']}>{record.name}</span>
            <span className={styles['student-code']}>Mã HS: {record.id}</span>
          </div>
        </div>
      ),
    },
    {
      title: 'Trạng thái điểm danh',
      key: 'status',
      width: '35%',
      render: (_, record: Student) => (
        <Radio.Group
          value={attendanceRecords[record.id]?.status || 'present'} // Đảm bảo có giá trị mặc định
          onChange={e => handleStatusChange(record.id, e.target.value as AttendanceStatus)}
          className={styles['status-select']}
          optionType="button"
          buttonStyle="solid"
        >
          <Radio.Button value="PRESENT">Tham gia</Radio.Button>
          <Radio.Button value="ABSENT">Vắng</Radio.Button>
        </Radio.Group>
      ),
    },
    {
      title: 'Lý do (nếu có)',
      key: 'reason',
      width: '25%',
      render: (_, record: Student) => (
        <Input.TextArea
          placeholder="Nhập lý do vắng/đi muộn..."
          value={attendanceRecords[record.id]?.reason || ''}
          onChange={e => handleReasonChange(record.id, e.target.value)}
          autoSize={{ minRows: 1, maxRows: 3 }}
          disabled={attendanceRecords[record.id]?.status === 'PRESENT'} // Chỉ cho phép nhập lý do khi vắng/đi muộn
          className={styles['reason-input']}
        />
      ),
    },
  ];

  return (
    <Modal
      closable={{ 'aria-label': 'Custom Close Button' }}
      width={'80%'}
      footer=""
      style={{ padding: 0 }}
      open={isModalOpen}
      onOk={handleOk}
      onCancel={handleCancel}
    >
      <div className={styles['attendance-page']}>
        <Card className={styles['attendance-container']}>
          <div className={styles.header}>
            <h2>
              <CheckCircleOutlined /> Điểm Danh Học Sinh
            </h2>
            <p>Buổi học: Lớp Học ABC - Ngày: {currentAttendanceDate}</p>
          </div>

          <Table
            columns={columns}
            dataSource={listStudent}
            rowKey="id"
            pagination={false}
            bordered
          />

          <div className={styles['submit-button-container']}>
            <Button
              type="primary"
              icon={<SaveOutlined />}
              onClick={handleSubmitAttendance}
              loading={loading}
              size="large"
            >
              Nộp Điểm Danh
            </Button>
          </div>
        </Card>
      </div>
    </Modal>
  );
};

export default AttendanceDetailPage;
