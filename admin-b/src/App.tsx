import { Routes, Route } from 'react-router-dom';

import './App.scss';

function App() {
  return (
    <Routes>
      <Route path="/" element={<h2>Admin B - Dashboard</h2>} />
      <Route path="/settings" element={<h2>Admin B - Settings</h2>} />
    </Routes>
  );
}

export default App;
