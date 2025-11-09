import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import DanhSachAff from './pages/DanhSachAff';
import DanhSachDaiLy from './pages/DanhSachDaiLy';
import TaoDaiLy from './pages/TaoDaiLy';
import TopAff from './pages/TopAff';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/danh-sach-aff" element={<DanhSachAff />} />
        <Route path="/danh-sach-dai-ly" element={<DanhSachDaiLy />} />
        <Route path="/tao-dai-ly" element={<TaoDaiLy />} />
        <Route path="/top-aff" element={<TopAff />} />
      </Routes>
    </Router>
  );
}

export default App;
