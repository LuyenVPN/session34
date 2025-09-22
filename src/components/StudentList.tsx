import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import React from "react";
import type { Student } from "../utils/types";
import { useDispatch } from "react-redux";

interface StudentListProps {
  students: Student[];
  onEdit: (student: Student) => void;
}

const StudentList: React.FC<StudentListProps> = ({ students, onEdit }) => {
  const dispatch = useDispatch();

  const handleDelete = (s: Student) => {
    const ok = window.confirm("Co chac chan muon xoa?");
    if (!ok) return;
    dispatch({ type: "DELETE", payload: s.id });
  };

  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>#</TableCell>
            <TableCell>Ma sinh vien</TableCell>
            <TableCell>Ten sinh vien</TableCell>
            <TableCell>Tuoi</TableCell>
            <TableCell>Gioi tinh</TableCell>
            <TableCell>Hanh dong</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {students.map((s, i) => (
            <TableRow key={s.id}>
              <TableCell>{i + 1}</TableCell>
              <TableCell>{s.id}</TableCell>
              <TableCell>{s.name}</TableCell>
              <TableCell>{s.age}</TableCell>
              <TableCell>{s.gender}</TableCell>
              <TableCell>
                <div className="flex gap-2">
                  <Button variant="contained" color="error">
                    Xem
                  </Button>
                  <Button
                    variant="contained"
                    color="warning"
                    onClick={() => onEdit(s)}
                  >
                    Sua
                  </Button>
                  <Button
                    variant="contained"
                    color="success"
                    onClick={() => handleDelete(s)}
                  >
                    Xoa
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default StudentList;
