import { useState, useContext } from "react";
import { AdminDataContext } from "../context/AdminDataContext";

export default function RoomForm() {
  const [room, setRoom] = useState({ number: "", type: "Classroom", capacity: "" });
  const { addRoom } = useContext(AdminDataContext); // get addRoom from context

  const handleChange = (e) => {
    setRoom({ ...room, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addRoom(room); // store data in context
    console.log("Room Added:", room);
    setRoom({ number: "", type: "Classroom", capacity: "" }); // reset form
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-lg mx-auto">
      <h2 className="text-xl font-bold mb-4 text-gray-700">Add Room</h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          type="text"
          name="number"
          placeholder="Room Number"
          value={room.number}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
          required
        />
        <select
          name="type"
          value={room.type}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
        >
          <option value="Classroom">Classroom</option>
          <option value="Lab">Lab</option>
          <option value="Seminar Hall">Seminar Hall</option>
        </select>
        <input
          type="number"
          name="capacity"
          placeholder="Capacity"
          value={room.capacity}
          onChange={handleChange}
          className="w-full border rounded-lg p-2"
          required
        />
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
        >
          Add Room
        </button>
      </form>
    </div>
  );
}
