import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import StudentForm from "../components/StudentForm";
import StudentList from "../components/StudentList";
import Toolbar from "../components/Toolbar";
import type { Student } from "../utils/types";
import { v4 as uuidv4 } from "uuid";

const StudentManagement = () => {
  const dispatch = useDispatch();
  const [toggle, setToggle] = useState<string>("OFF");
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [searchKeyword, setSearchKeyword] = useState<string>("");
  const students = useSelector((data: any) => data.students);

  const handleSearch = (keyword: string) => {
    setSearchKeyword(keyword.trim().toLowerCase());
  };

  const isShow = (flag: string) => {
    setToggle(flag);
    if (flag === "OFF") setEditingStudent(null);
  };

  const handleEditStudent = (student: Student) => {
    setEditingStudent(student);
    setToggle("ON");
  };

  const handleAddOrUpdateStudent = (student: Student, isEdit: boolean) => {
    if (isEdit) {
      dispatch({ type: "UPDATE", payload: student });
    } else {
      dispatch({ type: "ADD", payload: { ...student, id: uuidv4() } });
    }
    setEditingStudent(null);
    setToggle("OFF");
  };

 
  const filteredStudents = searchKeyword
    ? students.filter((s: Student) =>
        s.name.toLowerCase().includes(searchKeyword)
      )
    : students;

  return (
    <div className="flex gap-6 p-6">
      <div className="flex-1">
        <Toolbar isShow={isShow} onSearch={handleSearch} />
        <StudentList students={filteredStudents} onEdit={handleEditStudent} />
      </div>
      <StudentForm
        isShow={isShow}
        toggle={toggle}
        editingStudent={editingStudent}
        onSubmit={handleAddOrUpdateStudent}
      />
    </div>
  );
};

export default StudentManagement;
