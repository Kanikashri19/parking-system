import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const VisitorView = () => {
  const [freeSlots, setFreeSlots] = useState([]);

  useEffect(() => {
    const fetchFreeSlots = async () => {
      try {
        const res = await axios.get('https://parking-system-mods.onrender.com/api/slots/free');
        setFreeSlots(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchFreeSlots();
    const interval = setInterval(fetchFreeSlots, 5000); 
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-4xl font-bold text-gray-800 mb-2">🚗 Parking Availability</h1>
      <p className="text-gray-600 mb-10">Real-time status of free slots for visitors</p>
      
      {/* Grid for Slots */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6 max-w-4xl w-full px-4">
        {freeSlots.length > 0 ? (
          freeSlots.map(slot => (
            <div key={slot._id} className="bg-green-500 hover:bg-green-600 text-white font-bold text-2xl h-24 rounded-xl shadow-lg flex items-center justify-center transform hover:scale-105 transition duration-300">
              {slot.slotNumber}
            </div>
          ))
        ) : (
          <div className="col-span-full text-center text-red-500 text-xl font-semibold">
            🚫 No Free Slots Available
          </div>
        )}
      </div>

      <div className="mt-12">
        <Link to="/login" className="text-blue-600 hover:underline text-lg font-medium">
          🔐 Staff & Resident Login
        </Link>
      </div>
    </div>
  );
};

export default VisitorView;

// import React from 'react';

// const VisitorView = () => {
//   return <h1>VisitorView Page</h1>;
// };

// export default VisitorView;