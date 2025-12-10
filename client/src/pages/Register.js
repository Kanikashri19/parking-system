import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'resident', // Default role
    slotNumber: ''
  });
  const navigate = useNavigate();

  const { name, email, password, role, slotNumber } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      // Convert slotNumber to number if it exists
      const dataToSend = { ...formData, slotNumber: slotNumber ? Number(slotNumber) : null };
      
      await axios.post('https://parking-system-mods.onrender.com/api/auth/register', dataToSend);
      
      alert('Registration Successful! Please Login.');
      navigate('/login');
    } catch (err) {
      alert(err.response?.data?.msg || 'Registration failed');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', textAlign: 'center' }}>
      <h2>Register</h2>
      <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input type="text" placeholder="Name" name="name" value={name} onChange={onChange} required style={{ padding: '10px' }} />
        <input type="email" placeholder="Email" name="email" value={email} onChange={onChange} required style={{ padding: '10px' }} />
        <input type="password" placeholder="Password" name="password" value={password} onChange={onChange} required style={{ padding: '10px' }} />
        
        <select name="role" value={role} onChange={onChange} style={{ padding: '10px' }}>
          <option value="resident">Resident</option>
          <option value="guard">Guard</option>
        </select>

        {/* Only show Slot Number if role is Resident */}
        {role === 'resident' && (
          <input 
            type="number" 
            placeholder="Assigned Slot Number (e.g. 101)" 
            name="slotNumber" 
            value={slotNumber} 
            onChange={onChange} 
            required 
            style={{ padding: '10px' }}
          />
        )}

        <button type="submit" style={{ padding: '10px', background: 'green', color: 'white', border: 'none' }}>
          Register
        </button>
      </form>
      <p>Already have an account? <a href="/login">Login</a></p>
    </div>
  );
};

export default Register;


// import React from 'react';

// const Register = () => {
//   return <h1>Register Page</h1>;
// };

// export default Register;