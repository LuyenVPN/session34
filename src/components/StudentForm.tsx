import {
  Button,
  MenuItem,
  Select,
  TextField,
  type SelectChangeEvent,
} from "@mui/material";
import React from "react";
import type { Student } from "../utils/types";
import { useDispatch } from "react-redux";
import { v4 as uuidv4 } from "uuid";

interface StudentFormProps {
  onSubmit: (student: Student, isEdit: boolean) => void;
  toggle: string;
  isShow: (key: string) => void;
  editingStudent: Student | null;
}

type InputChangeEvent = React.ChangeEvent<
  HTMLInputElement | HTMLTextAreaElement
>;
type FormChangeEvent = InputChangeEvent | SelectChangeEvent;

const StudentForm: React.FC<StudentFormProps> = ({
  onSubmit,
  toggle,
  isShow,
  editingStudent,
}) => {
  const [form, setForm] = React.useState<Student>({
    id: "",
    name: "",
    age: 18,
    gender: "Nam",
    birthday: "",
    address: "",
  });

  React.useEffect(() => {
    if (editingStudent) setForm(editingStudent);
    else setForm({
      id: "",
      name: "",
      age: 18,
      gender: "Nam",
      birthday: "",
      address: "",
    });
  }, [editingStudent]);

  const dispatch = useDispatch();

  const handleChange = (e: FormChangeEvent) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      !form.name.trim() ||
      !form.age ||
      !form.gender ||
      !form.birthday?.trim() ||
      !form.address?.trim()
    ) {
      alert("Khong duoc de trong truong nao");
      return;
    }

    let studentData: Student;
    let isEdit = false;
    if (editingStudent) {
      studentData = { ...form };
      isEdit = true;
      dispatch({ type: "UPDATE", payload: studentData });
    } else {
      studentData = { ...form, id: uuidv4() };
      dispatch({ type: "ADD", payload: studentData });
    }
    onSubmit(studentData, isEdit);
    setForm({
      id: "",
      name: "",
      age: 18,
      gender: "Nam",
      birthday: "",
      address: "",
    });
    isShow("OFF");
  };

  const handleOff = () => {
    isShow("OFF");
  };

  return (
    <>
      {toggle === "ON" ? (
        <div className="w-1/3 p-4 border rounded-xl shadow">
          <div className="flex justify-between items-center">
            <h2 className="font-semibold mb-4">
              {editingStudent ? "Cap nhat thong tin" : "Thong Tin Sinh Vien"}
            </h2>
            <button onClick={handleOff}>X</button>
          </div>
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            <TextField
              error={false}
              label="Ten sinh vien"
              name="name"
              value={form.name}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              error={false}
              label="Tuoi"
              name="age"
              type="number"
              value={form.age}
              onChange={handleChange}
              fullWidth
            />
            <Select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              fullWidth
            >
              <MenuItem value="Nam">Nam</MenuItem>
              <MenuItem value="Nu">Nu</MenuItem>
            </Select>
            <TextField
              error={false}
              type="date"
              label="Ngay sinh"
              name="birthday"
              value={form.birthday}
              onChange={handleChange}
              fullWidth
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              error={false}
              label="Dia chi"
              name="address"
              value={form.address}
              onChange={handleChange}
              fullWidth
            />
            <Button type="submit" variant="contained" color="primary">
              {editingStudent ? "Cap nhat" : "Them moi"}
            </Button>
          </form>
        </div>
      ) : (
        ""
      )}
    </>
  );
};

export default StudentForm;
