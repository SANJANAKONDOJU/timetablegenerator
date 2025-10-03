import { useState, useContext } from "react";
import { AdminDataContext } from "../context/AdminDataContext";

export default function CourseForm() {
  const [course, setCourse] = useState({ name: "", code: "", hours: "" });
  const { addCourse } = useContext(AdminDataContext);

  const handleChange = (e) => setCourse({ ...course, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    addCourse(course); // store in context
    console.log("Courses:", course);
    setCourse({ name: "", code: "", hours: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-6 w-full max-w-lg mx-auto">
      <h2 className="text-xl font-bold mb-4 text-gray-700">Add Course</h2>
      <input name="name" value={course.name} onChange={handleChange} placeholder="Course Name" className="w-full border rounded-lg p-2 mb-2" required />
      <input name="code" value={course.code} onChange={handleChange} placeholder="Course Code" className="w-full border rounded-lg p-2 mb-2" required />
      <input name="hours" type="number" value={course.hours} onChange={handleChange} placeholder="Hours per Week" className="w-full border rounded-lg p-2 mb-2" required />
      <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">Add Course</button>
    </form>
  );
}
