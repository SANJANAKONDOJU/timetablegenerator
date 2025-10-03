import { useState } from "react";
import CourseForm from "../../components/CourseForm";

export default function AdminDashboard() {
  const [page, setPage] = useState("courses");

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-indigo-700 text-white flex flex-col">
        <h2 className="text-xl font-bold p-4 border-b border-indigo-500">
          Admin Panel
        </h2>
        <button onClick={() => setPage("courses")} className="p-3 hover:bg-indigo-600">Courses</button>
        <button onClick={() => setPage("faculty")} className="p-3 hover:bg-indigo-600">Faculty</button>
        <button onClick={() => setPage("rooms")} className="p-3 hover:bg-indigo-600">Rooms</button>
        <button onClick={() => setPage("timetable")} className="p-3 hover:bg-indigo-600">Generate Timetable</button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 bg-gray-100 overflow-auto">
        {page === "courses" && <CourseForm />}
        {page === "faculty" && <h1 className="text-2xl">Manage Faculty (Coming Soon)</h1>}
        {page === "rooms" && <h1 className="text-2xl">Manage Rooms (Coming Soon)</h1>}
        {page === "timetable" && <h1 className="text-2xl">Generate Timetable (Coming Soon)</h1>}
      </div>
    </div>
  );
}
