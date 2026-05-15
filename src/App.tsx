import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ClientList from './pages/ClientList';
import ClientForm from './pages/ClientForm';
import ClientProfile from './pages/ClientProfile';
import EvaluationForm from './pages/EvaluationForm';
import WorkoutBuilder from './pages/WorkoutBuilder';
import { seedExercises } from './db/db';

function App() {
  useEffect(() => {
    seedExercises().catch(console.error);
  }, []);

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/clients" element={<ClientList />} />
          <Route path="/clients/new" element={<ClientForm />} />
          <Route path="/clients/:id" element={<ClientProfile />} />
          <Route path="/evaluations/new/:clientId" element={<EvaluationForm />} />
          <Route path="/workouts" element={<WorkoutBuilder />} />
          {/* Add more routes here as needed (e.g. /exercises) */}
          <Route path="*" element={<div className="text-white">UNDER CONSTRUCTION / MODULE NOT FOUND</div>} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
