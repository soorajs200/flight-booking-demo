import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { flights } from '../data';
import { Plane, IndianRupee } from 'lucide-react';

const FlightCard = ({ flight }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden mb-4">
      <div className="p-4">
        <div className="flex justify-between items-start">
          <div className="flex items-center">
            <div className="bg-blue-100 p-2 rounded-full mr-4">
              <Plane className="text-blue-500" />
            </div>
            <div>
              <p className="font-bold text-lg text-gray-800">{flight.airline}</p>
              <p className="text-sm text-gray-500">{flight.from} to {flight.to}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-bold text-xl text-gray-800 flex items-center"><IndianRupee size={18} />{flight.price.toLocaleString()}</p>
            <p className="text-sm text-gray-500">per adult</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 items-center text-center">
          <div>
            <p className="text-lg font-semibold text-gray-800">{flight.departure}</p>
            <p className="text-sm text-gray-500">{flight.from}</p>
          </div>
          <div className="text-gray-500">
            <p className="text-sm">{flight.duration}</p>
            <div className="relative w-full h-px bg-gray-300 my-1">
              <div className="absolute left-0 top-1/2 w-2 h-2 bg-gray-400 rounded-full -translate-y-1/2"></div>
              <div className="absolute right-0 top-1/2 w-2 h-2 bg-gray-400 rounded-full -translate-y-1/2"></div>
            </div>
            <p className="text-xs">{flight.stops === 0 ? 'Non-stop' : `${flight.stops} stop(s)`}</p>
          </div>
          <div>
            <p className="text-lg font-semibold text-gray-800">{flight.arrival}</p>
            <p className="text-sm text-gray-500">{flight.to}</p>
          </div>
        </div>
      </div>
      <div className="bg-gray-50 p-4 flex justify-end">
        <button 
          onClick={() => navigate('/details')}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition duration-300"
        >
          Book Now
        </button>
      </div>
    </div>
  );
};

const FlightsPage = () => {
  const [searchParams] = useSearchParams();
  const from = searchParams.get('from');
  const to = searchParams.get('to');

  let filteredFlights = flights.filter(
    flight => flight.from.toLowerCase() === (from || '').toLowerCase() &&
              flight.to.toLowerCase() === (to || '').toLowerCase()
  );

  if (filteredFlights.length === 0) {
    filteredFlights = flights;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="md:col-span-1">
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-bold text-lg mb-4">Filters</h3>
            <div className="mb-6">
              <h4 className="font-semibold mb-2">Stops</h4>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input type="checkbox" className="form-checkbox text-blue-600" />
                  <span className="ml-2 text-gray-700">Non-stop</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="form-checkbox text-blue-600" />
                  <span className="ml-2 text-gray-700">1 Stop</span>
                </label>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Price Range</h4>
              <input type="range" min="3000" max="6000" className="w-full" />
               <div className="flex justify-between text-sm text-gray-600 mt-1">
                <span>₹3,000</span>
                <span>₹6,000</span>
              </div>
            </div>
          </div>
        </aside>
        
        <main className="md:col-span-3">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Available Flights ({from} to {to})</h2>
          <div>
            {filteredFlights.map(flight => (
              <FlightCard key={flight.id} flight={flight} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default FlightsPage;