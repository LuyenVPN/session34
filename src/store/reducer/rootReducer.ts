import { combineReducers } from "redux";
import { reducerStudent } from "./reducerStudents";


export const rootReducer= combineReducers({
    students: reducerStudent,
})