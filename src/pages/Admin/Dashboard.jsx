import { useState, useContext } from "react";
import CourseForm from "../../components/CourseForm";
import FacultyForm from "../../components/FacultyForm";
import RoomForm from "../../components/RoomForm";
import TimetableGrid from "../../components/TimeTableGrid";
import { AdminDataContext } from "../../context/AdminDataContext";

export default function AdminDashboard() {
  const [page, setPage] = useState("courses");
  const { courses, faculty, rooms } = useContext(AdminDataContext);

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
          <div className="text-center mt-10">
            <h1 className="text-2xl font-bold mb-4">Generate Timetable</h1>
            <button
              className="bg-green-600 text-white py-2 px-6 rounded-lg hover:bg-green-700 mb-4"
              onClick={() => {
                console.log("Courses:", courses);
                console.log("Faculty:", faculty);
                console.log("Rooms:", rooms);
                alert("Check console for all data!");
              }}
            >
              Generate
            </button>

            <div className="mt-6">
              <TimetableGrid />
            </div>

            <div className="mt-6 text-left max-w-xl mx-auto bg-white p-4 rounded-lg shadow-md">
              <h2 className="text-lg font-bold mb-2">Summary of Added Data:</h2>
              <p><strong>Courses:</strong> {courses.length}</p>
              <p><strong>Faculty:</strong> {faculty.length}</p>
              <p><strong>Rooms:</strong> {rooms.length}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
