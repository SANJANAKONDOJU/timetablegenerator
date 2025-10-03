import { useState } from "react";

export default function CourseForm() {
  const [course, setCourse] = useState({ name: "", code: "", hours: "" });

  const handleChange = (e) => {
    setCourse({ ...course, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Course Added:", course); // Later: send to backend
    setCourse({ name: "", code: "", hours: "" });
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-lg mx-auto">
      <h2 className="text-xl font-bold mb-4 text-gray-700">Add Course</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-gray-600 mb-1">Course Name</label>
          <input
            type="text"
            name="name"
            value={course.name}
            onChange={handleChange}
            placeholder="Enter course name"
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>
        <div>
          <label className="block text-gray-600 mb-1">Course Code</label>
          <input
            type="text"
            name="code"
            value={course.code}
            onChange={handleChange}
            placeholder="Enter course code"
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>
        <div>
          <label className="block text-gray-600 mb-1">Hours per Week</label>
          <input
            type="number"
            name="hours"
            value={course.hours}
            onChange={handleChange}
            placeholder="e.g. 4"
            className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
        >
          Add Course
        </button>
      </form>
    </div>
  );
}
