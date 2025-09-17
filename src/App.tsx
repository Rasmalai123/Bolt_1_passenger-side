import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import BusList from './pages/BusList';
import Schedule from './pages/Schedule';
import LiveTracking from './pages/LiveTracking';
import TripPlanner from './pages/TripPlanner';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/buses/:destination" element={<BusList />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/track/:busNumber" element={<LiveTracking />} />
          <Route path="/trip-planner" element={<TripPlanner />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;