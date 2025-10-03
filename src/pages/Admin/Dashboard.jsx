import { useState } from "react";
import CourseForm from "../../components/CourseForm";
import FacultyForm from "../../components/FacultyForm";
import RoomForm from "../../components/RoomForm";

export default function AdminDashboard() {
  const [page, setPage] = useState("courses");

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-indigo-700 text-white flex flex-col">
        <h2 className="text-xl font-bold p-4 border-b border-indigo-500">Admin Panel</h2>
        <button onClick={() => setPage("courses")} className="p-3 hover:bg-indigo-600">Courses</button>
        <button onClick={() => setPage("faculty")} className="p-3 hover:bg-indigo-600">Faculty</button>
        <button onClick={() => setPage("rooms")} className="p-3 hover:bg-indigo-600">Rooms</button>
        <button onClick={() => setPage("timetable")} className="p-3 hover:bg-indigo-600">Generate Timetable</button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 bg-gray-100 overflow-auto">
        {page === "courses" && <CourseForm />}
        {page === "faculty" && <FacultyForm />}
        {page === "rooms" && <RoomForm />}
        {page === "timetable" && (
          <div className="text-center mt-20">
            <h1 className="text-2xl font-bold mb-4">Generate Timetable</h1>
            <button className="bg-green-600 text-white py-2 px-6 rounded-lg hover:bg-green-700">
              Generate
            </button>
            <p className="mt-4 text-gray-600">This will later generate the timetable based on added courses, faculty, and rooms.</p>
          </div>
        )}
      </div>
    </div>
  );
}
