import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ResidentDashboard = () => {
  const [slot, setSlot] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleToggle = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('https://parking-system-mods.onrender.com/api/slots/toggle', {}, {
        headers: { 'x-auth-token': token }
      });
      setSlot(res.data.slot);
      setLoading(false);
    } catch (err) {
      alert(err.response?.data?.msg || 'Error toggling slot');
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">🏠 Resident Portal</h1>
        <p className="text-gray-500 mb-8">Manage your assigned parking space</p>

        {slot ? (
          <div className={`p-6 rounded-xl mb-8 transition-colors duration-500 ${slot.status === 'free' ? 'bg-green-100 border-2 border-green-400' : 'bg-red-100 border-2 border-red-400'}`}>
            <h2 className="text-xl font-semibold text-gray-700">Slot #{slot.slotNumber}</h2>
            <p className="text-4xl font-bold mt-2 uppercase tracking-wide" style={{ color: slot.status === 'free' ? '#15803d' : '#b91c1c' }}>
              {slot.status === 'free' ? 'VACANT' : 'OCCUPIED'}
            </p>
          </div>
        ) : (
          <div className="bg-gray-100 p-6 rounded-xl mb-8 border-2 border-dashed border-gray-300">
            <p className="text-gray-500">Status unknown. Click toggle to update.</p>
          </div>
        )}

        <button 
          onClick={handleToggle} 
          disabled={loading}
          className={`w-full py-4 rounded-xl text-white font-bold text-lg shadow-md transition-transform transform active:scale-95 ${loading ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700'}`}
        >
          {loading ? 'Updating...' : '🔄 Toggle Slot Status'}
        </button>

        <button onClick={handleLogout} className="mt-6 text-gray-400 hover:text-gray-600 underline text-sm">
          Log out
        </button>
      </div>
    </div>
  );
};

export default ResidentDashboard;

// import React from 'react';

// const ResidentDashboard = () => {
//   return <h1>ResidentDashboard Page</h1>;
// };

// export default ResidentDashboard;