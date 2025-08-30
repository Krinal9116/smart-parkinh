import React, { useState } from "react";

const ParkingList = ({ parkings, deleteParking, updateParking }) => {
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const handleEdit = (parking) => {
    setEditId(parking.id);
    setEditForm(parking);
  };

  const handleSave = () => {
    updateParking(editForm);
    setEditId(null);
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-center border-collapse">
        <thead>
          <tr className="bg-gradient-to-r from-purple-400 to-pink-400 text-white">
            <th className="p-3">Car No</th>
            <th className="p-3">Owner</th>
            <th className="p-3">Slot</th>
            <th className="p-3">Date</th>
            <th className="p-3">Time In</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {parkings.length === 0 ? (
            <tr>
              <td colSpan="6" className="p-6 text-gray-500 italic">
                🚘 No Parking Records
              </td>
            </tr>
          ) : (
            parkings.map((p) => (
              <tr
                key={p.id}
                className="border-b hover:bg-gradient-to-r hover:from-blue-100 hover:to-purple-100 transition"
              >
                <td className="p-3">
                  {editId === p.id ? (
                    <input
                      value={editForm.carNo}
                      onChange={(e) =>
                        setEditForm({ ...editForm, carNo: e.target.value })
                      }
                      className="border p-1 rounded"
                    />
                  ) : (
                    p.carNo
                  )}
                </td>
                <td className="p-3">
                  {editId === p.id ? (
                    <input
                      value={editForm.owner}
                      onChange={(e) =>
                        setEditForm({ ...editForm, owner: e.target.value })
                      }
                      className="border p-1 rounded"
                    />
                  ) : (
                    p.owner
                  )}
                </td>
                <td className="p-3">
                  {editId === p.id ? (
                    <input
                      value={editForm.slot}
                      onChange={(e) =>
                        setEditForm({ ...editForm, slot: e.target.value })
                      }
                      className="border p-1 rounded"
                    />
                  ) : (
                    p.slot
                  )}
                </td>
                <td className="p-3">{p.date}</td>
                <td className="p-3">{p.time}</td>
                <td className="p-3 space-x-2">
                  {editId === p.id ? (
                    <>
                      <button
                        onClick={handleSave}
                        className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600"
                      >
                        💾 Save
                      </button>
                      <button
                        onClick={() => setEditId(null)}
                        className="bg-gray-400 text-white px-3 py-1 rounded-lg hover:bg-gray-500"
                      >
                        ❌ Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleEdit(p)}
                        className="bg-yellow-400 text-white px-3 py-1 rounded-lg hover:bg-yellow-500"
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => deleteParking(p.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                      >
                        🗑️ Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ParkingList;
