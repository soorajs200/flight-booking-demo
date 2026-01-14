import React from 'react';
import { Link } from 'react-router-dom';
import { Plane } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-blue-600">
          <Plane size={28} />
          <span>FlightBook</span>
        </Link>
      </div>
    </header>
  );
};

export default Header;
