import { useState, useContext } from "react";
import { AdminDataContext } from "../context/AdminDataContext";

export default function FacultyForm() {
  const [faculty, setFaculty] = useState({ name: "", email: "", dept: "" });
  const { addFaculty } = useContext(AdminDataContext); // get addFaculty from context

  const handleChange = (e) => {
    setFaculty({ ...faculty, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addFaculty(faculty); // store data in context
    console.log("Faculty Added:", faculty);
    setFaculty({ name: "", email: "", dept: "" }); // reset form
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-lg mx-auto">
      <h2 className="text-xl font-bold mb-4 text-gray-700">Add Faculty</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={faculty.name}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={faculty.email}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
          required
        />
        <input
          type="text"
          name="dept"
          placeholder="Department"
          value={faculty.dept}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
          required
        />
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
        >
          Add Faculty
        </button>
      </form>
    </div>
  );
}
