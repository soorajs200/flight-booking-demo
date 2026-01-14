import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import FlightsPage from './pages/FlightsPage';
import DetailsPage from './pages/DetailsPage';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route 
            path="/flights" 
            element={
              <ErrorBoundary>
                <FlightsPage />
              </ErrorBoundary>
            } 
          />
          <Route path="/details" element={<DetailsPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;