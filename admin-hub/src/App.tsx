import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

const AdminAWrapper = lazy(() => import('./components/AdminAWrapper/AdminAWrapper'));
const AdminBWrapper = lazy(() => import('./components/AdminBWrapper/AdminBWrapper'));

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ display: 'flex' }}>
        <nav style={{ width: 200, background: '#eee', padding: 16 }}>
          <h3 style={{ color: '#000' }}>Admin Hub</h3>
          <ul>
            <li>
              <Link to="/">🏠 Hub Home</Link>
            </li>
            <li>
              <Link to="/adminA">📊 Admin A</Link>
            </li>
            <li>
              <Link to="/adminA/settings">📊 Admin A settings</Link>
            </li>
            <li>
              <Link to="/adminB">⚙️ Admin B</Link>
            </li>
            <li>
              <Link to="/adminB/settings">📊 Admin B settings</Link>
            </li>
          </ul>
        </nav>

        <main style={{ flex: 1, padding: 16 }}>
          <Routes>
            <Route path="/" element={<h2>Welcome to Admin Hub</h2>} />
            <Route
              path="/adminA/*"
              element={
                <Suspense fallback={<div>Loading Admin A...</div>}>
                  <AdminAWrapper />
                </Suspense>
              }
            />
            <Route
              path="/adminB/*"
              element={
                <Suspense fallback={<div>Loading Admin B...</div>}>
                  <AdminBWrapper />
                </Suspense>
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
