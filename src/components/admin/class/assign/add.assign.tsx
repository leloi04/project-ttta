import React, { useEffect, useState } from 'react';
import {
  App,
  Button,
  Divider,
  Form,
  Input,
  Modal,
  Select,
  type FormProps,
  type SelectProps,
} from 'antd';
import { assignClassAPI, getCoursesAPI, getStudentAPI, getUserAPI } from '@/services/api';

interface IProp {
  openModalAssign: boolean;
  setOpenModalAssign: (v: boolean) => void;
  setDataClass: (v: IClass | null) => void;
  dataClass: IClass | null;
}

type FieldType = {
  classId: string;
  courseId?: string;
  studentsId?: string[];
};

const AddAssignClass = (props: IProp) => {
  const { openModalAssign, setOpenModalAssign, dataClass, setDataClass } = props;
  const [form] = Form.useForm();
  const [isSubmit, setIsSubmit] = useState<boolean>(false);
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<string[]>([]);
  const [OPTIONS, setOPTIONS] = useState<IUserModal[]>([]);
  const [listCourses, setListCourses] = useState<ICourseModal[]>([]);
  const { message } = App.useApp();

  useEffect(() => {
    const fetchData = async () => {
      const listUSer = await getStudentAPI();
      setOPTIONS(listUSer.data as any);
      const listCourse = await getCoursesAPI('pageSize=10000');
      setListCourses(listCourse.data.result);
    };

    fetchData();
  }, []);

  useEffect(() => {
    form.setFieldsValue({
      classId: dataClass?._id,
    });
  }, [dataClass]);

  useEffect(() => {
    if (!openModalAssign) {
      setDataClass(null);
      form.resetFields();
    }
  }, [openModalAssign]);

  const onFinish: FormProps<FieldType>['onFinish'] = async values => {
    const { classId } = values;
    const courseId = selectedCourse[0];
    const studentIds = selectedStudents;
    setIsSubmit(true);
    const options = { courseId, studentIds };
    const res = await assignClassAPI(classId, options);
    if (res.data) {
      message.success(`thêm thành công ${res.data.assigned} học sinh`);
      form.resetFields();
      setOpenModalAssign(false);
    } else {
      message.error((res as any).message);
    }
    setIsSubmit(false);
  };

  const handleChange = (value: string[]) => {
    console.log(`selected ${value}`);
    setSelectedCourse(value);
  };

  const filteredOptions = OPTIONS.filter(o => !selectedStudents.includes(o._id));

  const options: SelectProps['options'] = listCourses.map(item => {
    return {
      value: item?._id,
      label: item?.name,
    };
  });

  return (
    <>
      <Form
        form={form}
        name="register-form"
        onFinish={onFinish}
        autoComplete="off"
        layout="vertical"
      >
        <Form.Item<FieldType> label="ClassId" name="classId">
          <Input disabled />
        </Form.Item>

        <Form.Item<FieldType> label="Phân lớp theo khóa học" name="courseId">
          <Select
            mode="tags"
            maxCount={1}
            style={{ width: '100%' }}
            placeholder="Select Course"
            onChange={handleChange}
            options={options}
          />
        </Form.Item>

        <Form.Item<FieldType> label="Phân lớp cho từng sinh viên" name="studentsId">
          <Select
            mode="multiple"
            placeholder="Chọn sinh viên"
            labelInValue
            value={selectedStudents.map(id => {
              const user = filteredOptions.find(u => u._id === id);
              return {
                value: id,
                label: user?.name || id,
              };
            })}
            onChange={values => {
              const ids = values.map(v => v.value);
              setSelectedStudents(ids);
            }}
            options={filteredOptions.map(item => ({
              value: item._id,
              label: item.name,
            }))}
            optionFilterProp="label"
          />
        </Form.Item>
      </Form>
      <div style={{ display: 'flex', float: 'right' }}>
        <Button color="blue" variant="solid" onClick={() => form.submit()}>
          OK
        </Button>
      </div>
    </>
  );
};

export default AddAssignClass;
