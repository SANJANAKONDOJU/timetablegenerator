import { createContext, useState } from "react";

export const AdminDataContext = createContext();

export function AdminDataProvider({ children }) {
  const [courses, setCourses] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [rooms, setRooms] = useState([]);

  const addCourse = (course) => setCourses((prev) => [...prev, course]);
  const addFaculty = (fac) => setFaculty((prev) => [...prev, fac]);
  const addRoom = (room) => setRooms((prev) => [...prev, room]);

  return (
    <AdminDataContext.Provider
      value={{ courses, faculty, rooms, addCourse, addFaculty, addRoom }}
    >
      {children}
    </AdminDataContext.Provider>
  );
}
