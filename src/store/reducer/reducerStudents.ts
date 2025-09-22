import type { Student } from "../../utils/types";
type Action = {
  type: string;
  payload: any;
};

const initialState: Student[] = [
  {
    id: "SV001",
    name: "Nguyen Van B",
    age: 21,
    gender: "Nam",
    birthday: "2025-1-5",
    hometown: "Ha Noi",
    address: "Ha Noi",
  },
  {
    id: "SV002",
    name: "Nguyen Van B",
    age: 26,
    gender: "Nam",
    birthday: "2025-11-11",
    hometown: "Ha Noi",
    address: "Bac Ninh",
  },
  {
    id: "SV003",
    name: "Nguyen Thi C",
    age: 17,
    gender: "Nữ",
    birthday: "2025-6-9",
    hometown: "Ca Mau",
    address: "Ho Chi Minh",
  },
];

export const reducerStudent = (state = initialState, action: Action) => {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];
    case "DELETE":
      return state.filter((student) => student.id !== action.payload);
    case "UPDATE":
      return state.map((student) =>
        student.id === action.payload.id ? { ...student, ...action.payload } : student
      );
    default:
      return state;
  }
};
