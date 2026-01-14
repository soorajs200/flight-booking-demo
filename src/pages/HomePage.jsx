import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plane, Calendar, Users, ChevronDown } from 'lucide-react';

const HomePage = () => {
  const navigate = useNavigate();
  const [tripType, setTripType] = useState('round-trip');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [from, setFrom] = useState('New Delhi');
  const [to, setTo] = useState('Mumbai');

  const handleSearch = (e) => {
    e.preventDefault();

    const departure = new Date(departureDate);
    const year = departure.getFullYear();

    if (year < 2026) {
      alert('Departure year must be 2026 or later.');
      return;
    }

    if (tripType === 'round-trip') {
      const returning = new Date(returnDate);
      if (returning <= departure) {
        alert('Return date must be after the departure date.');
        return;
      }
    }

    navigate(`/flights?from=${from}&to=${to}`);
  };

  return (
    <div className="bg-blue-600 text-white">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">Find and Book a Flight</h1>
        <p className="text-xl mb-8 text-center text-blue-100">Search for the best deals on flights worldwide.</p>
        
        <div className="bg-white rounded-lg shadow-lg p-4 md:p-6 max-w-4xl mx-auto">
          <div className="flex border-b mb-4">
            <button 
              className={`py-2 px-4 font-semibold ${tripType === 'one-way' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
              onClick={() => setTripType('one-way')}
            >
              One-way
            </button>
            <button 
              className={`py-2 px-4 font-semibold ${tripType === 'round-trip' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500'}`}
              onClick={() => setTripType('round-trip')}
            >
              Round-trip
            </button>
          </div>

          <form onSubmit={handleSearch}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="relative col-span-1 md:col-span-2 lg:col-span-2">
                 <label className="text-gray-600 text-sm font-semibold mb-1 block">From</label>
                <div className="relative">
                    <Plane className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                      type="text" 
                      placeholder="New Delhi" 
                      className="w-full pl-10 pr-4 py-2 border rounded-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                      value={from}
                      onChange={(e) => setFrom(e.target.value)}
                      required 
                    />
                </div>
              </div>
              
              <div className="relative col-span-1 md:col-span-2 lg:col-span-2">
                 <label className="text-gray-600 text-sm font-semibold mb-1 block">To</label>
                <div className="relative">
                    <Plane className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                      type="text" 
                      placeholder="Mumbai" 
                      className="w-full pl-10 pr-4 py-2 border rounded-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                      value={to}
                      onChange={(e) => setTo(e.target.value)}
                      required 
                    />
                </div>
              </div>

              <div className="relative">
<input 
                      type="date" 
                      className="w-full pl-10 pr-4 py-2 border rounded-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                      value={departureDate}
                      onChange={(e) => setDepartureDate(e.target.value)}
                      required 
                    />
              </div>
              
              {tripType === 'round-trip' && (
                <div className="relative">
                   <label className="text-gray-600 text-sm font-semibold mb-1 block">Return</label>
                  <div className="relative">
                      <Calendar className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" size={20} />
                      <input 
                        type="date" 
                        className="w-full pl-10 pr-4 py-2 border rounded-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        required 
                      />
                  </div>
                </div>
              )}

              <div className="relative col-span-1 md:col-span-2 lg:col-span-1">
                 <label className="text-gray-600 text-sm font-semibold mb-1 block">Passengers</label>
                <div className="relative">
                  <Users className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" size={20} />
                  <select className="w-full pl-10 pr-4 py-2 border rounded-md text-gray-800 appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" required>
                    <option value="" disabled selected>Select Class</option>
                    <option>Economy</option>
                    <option>Premium Economy</option>
                    <option>Business</option>
                    <option>First</option>
                  </select>
                   <ChevronDown className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400" size={20} />
                </div>
              </div>
            </div>
            
            <div className="mt-6">
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300">
                Search Flights
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
