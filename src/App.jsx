import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import BookManager from './pages/BookManager';
import StudentManager from './pages/StudentManager';
import TransactionManager from './pages/TransactionManager';

function App() {
  return (
    <Router>
      <div style={{ display: 'flex' }}>
        <Sidebar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/books" element={<BookManager />} />
          <Route path="/students" element={<StudentManager />} />
          <Route path="/transactions" element={<TransactionManager />} />
          <Route path="/settings" element={<div className="main-content"><h1>System Configuration</h1></div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
