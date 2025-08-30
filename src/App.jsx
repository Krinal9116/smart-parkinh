import React, { useState, useEffect } from "react";
import ParkingForm from "./components/ParkingForm";
import ParkingList from "./components/ParkingList";

const App = () => {
  const [parkings, setParkings] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("parkings");
    if (saved) setParkings(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("parkings", JSON.stringify(parkings));
  }, [parkings]);

  const addParking = (parking) => {
    setParkings([...parkings, { ...parking, id: Date.now() }]);
  };

  const updateParking = (updated) => {
    setParkings(parkings.map((p) => (p.id === updated.id ? updated : p)));
  };

  const deleteParking = (id) => {
    setParkings(parkings.filter((p) => p.id !== id));
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-6">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl font-extrabold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
          🅿️ Smart Parking System
        </h1>

        <ParkingForm addParking={addParking} />
        <ParkingList
          parkings={parkings}
          deleteParking={deleteParking}
          updateParking={updateParking}
        />
      </div>
    </div>
  );
};

export default App;
