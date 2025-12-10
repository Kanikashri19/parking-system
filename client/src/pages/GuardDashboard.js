import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const GuardDashboard = () => {
  const [slots, setSlots] = useState([]);
  const navigate = useNavigate();

  const fetchSlots = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/slots/all', {
        headers: { 'x-auth-token': token }
      });
      setSlots(res.data);
    } catch (err) {
      alert('Error fetching slots');
    }
  };

  useEffect(() => { fetchSlots(); }, []);

  const updateSlot = async (slotNumber, newStatus) => {
    try {
      const token = localStorage.getItem('token');
      await axios.post('https://parking-system-mods.onrender.com/api/slots/update', 
        { slotNumber, status: newStatus },
        { headers: { 'x-auth-token': token } }
      );
      fetchSlots();
    } catch (err) {
      alert('Error updating slot');
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const getStatusColor = (status) => {
    if (status === 'free') return 'bg-green-100 border-green-500 text-green-800';
    if (status === 'resident-occupied') return 'bg-blue-100 border-blue-500 text-blue-800';
    return 'bg-orange-100 border-orange-500 text-orange-800';
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="flex justify-between items-center mb-8 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800">👮‍♂️ Guard Control Panel</h1>
        <button onClick={handleLogout} className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded shadow">
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {slots.map(slot => (
          <div key={slot._id} className={`border-l-4 p-4 rounded shadow-sm bg-white ${getStatusColor(slot.status)}`}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-2xl font-bold">#{slot.slotNumber}</span>
              <span className="text-xs font-uppercase font-bold tracking-wider opacity-75">{slot.status}</span>
            </div>
            
            <div className="flex flex-col gap-2 mt-4">
              <button onClick={() => updateSlot(slot.slotNumber, 'free')} className="text-sm bg-green-500 hover:bg-green-600 text-white py-1 rounded">
                Mark Free
              </button>
              <button onClick={() => updateSlot(slot.slotNumber, 'resident-occupied')} className="text-sm bg-blue-500 hover:bg-blue-600 text-white py-1 rounded">
                Mark Resident
              </button>
              <button onClick={() => updateSlot(slot.slotNumber, 'visitor-occupied')} className="text-sm bg-orange-500 hover:bg-orange-600 text-white py-1 rounded">
                Mark Visitor
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GuardDashboard;


// import React from 'react';

// const GuardDashboard = () => {
//   return <h1>GuardDashboard Page</h1>;
// };

// export default GuardDashboard;