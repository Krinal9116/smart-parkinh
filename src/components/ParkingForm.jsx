import React, { useState } from "react";

const ParkingForm = ({ addParking }) => {
  const [form, setForm] = useState({
    carNo: "",
    owner: "",
    slot: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.carNo || !form.slot || !form.date) {
      alert("Car Number, Slot & Date are required!");
      return;
    }
    addParking(form);
    setForm({ carNo: "", owner: "", slot: "", date: "", time: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 sm:grid-cols-6 gap-3 mb-8"
    >
      <input
        name="carNo"
        value={form.carNo}
        onChange={handleChange}
        placeholder="Car No"
        className="border-2 border-purple-400 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
      />
      <input
        name="owner"
        value={form.owner}
        onChange={handleChange}
        placeholder="Owner"
        className="border-2 border-pink-400 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600"
      />
      <input
        name="slot"
        value={form.slot}
        onChange={handleChange}
        placeholder="Slot No"
        className="border-2 border-blue-400 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
      />
      <input
        type="date"
        name="date"
        value={form.date}
        onChange={handleChange}
        className="border-2 border-orange-400 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
      />
      <input
        type="time"
        name="time"
        value={form.time}
        onChange={handleChange}
        className="border-2 border-green-400 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
      />
      <button
        type="submit"
        className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold p-2 rounded-lg hover:scale-105 transition-transform"
      >
        ➕ Add Parking
      </button>
    </form>
  );
};

export default ParkingForm;
