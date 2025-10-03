import { useContext } from "react";
import { AdminDataContext } from "../context/AdminDataContext";

// Predefined colors for courses
const courseColors = [
  "bg-red-300",
  "bg-green-300",
  "bg-blue-300",
  "bg-yellow-300",
  "bg-purple-300",
  "bg-pink-300",
  "bg-indigo-300",
  "bg-teal-300",
];

export default function TimetableGrid() {
  const { courses, faculty, rooms } = useContext(AdminDataContext);

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const times = ["9-10", "10-11", "11-12", "12-1", "2-3", "3-4"];

  // Get random item from array
  const getRandomItem = (arr) => (arr.length === 0 ? "" : arr[Math.floor(Math.random() * arr.length)]);

  // Assign a color per course
  const getCourseColor = (courseName) => {
    const index = courses.findIndex(c => c.name === courseName) % courseColors.length;
    return courseColors[index] || "bg-gray-200";
  };

  // Generate cell content
  const getCellContent = () => {
    if (courses.length === 0) return "";
    const course = getRandomItem(courses);
    const fac = getRandomItem(faculty);
    const room = getRandomItem(rooms);

    const color = getCourseColor(course.name);

    return (
      <div className={`${color} rounded-lg p-2 hover:scale-105 transition-transform duration-200`}>
        <div className="font-bold text-gray-800">{course.name}</div>
        {fac && <div className="text-sm text-gray-700">{fac.name}</div>}
        {room && <div className="text-sm text-gray-600">{room.number}</div>}
      </div>
    );
  };

  return (
    <div className="overflow-auto max-h-[70vh]">
      <table className="min-w-full border border-gray-300">
        <thead className="bg-indigo-700 text-white sticky top-0">
          <tr>
            <th className="border p-2">Time / Day</th>
            {days.map((day) => (
              <th key={day} className="border p-2">{day}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {times.map((time) => (
            <tr key={time}>
              <td className="border p-2 font-bold">{time}</td>
              {days.map((day) => (
                <td key={day + time} className="border p-2 text-center">
                  {getCellContent()}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
