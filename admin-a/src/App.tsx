import { Routes, Route, Link } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import './App.scss';

function App() {
  console.log('aaaa', useLocation());
  return (
    <>
      <nav style={{ width: 200, background: '#eee', padding: 16 }}>
        <h3 style={{ color: '#000' }}>Admin A Hub</h3>
        <ul>
          <li>
            <Link to="/">🏠 Admin A Home</Link>
          </li>
          <li>
            <Link to="/settings">📊 Admin A settings</Link>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<h2>Admin A - Dashboard</h2>} />
        <Route path="/settings" element={<h2>Admin A - Settings</h2>} />
      </Routes>
    </>
  );
}

export default App;
