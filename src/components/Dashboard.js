import React from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();

  if (!localStorage.getItem('loggedIn')) {
    navigate('/login');
    return null;
  }

  return (
    <div className="form-container">
      <h2>Welcome, {user?.name} 👋</h2>
      <p>You have successfully logged in.</p>
    </div>
  );
}

export default Dashboard;
