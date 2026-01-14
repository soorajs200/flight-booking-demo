import React, { useState } from 'react';

const SuccessModal = ({ onClose }) => (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div className="bg-white p-8 rounded-lg shadow-xl text-center">
      <h2 className="text-2xl font-bold text-green-600 mb-4">Booking Confirmed!</h2>
      <p className="text-gray-700 mb-6">Your flight has been successfully booked. A confirmation email has been sent to your address.</p>
      <button 
        onClick={onClose}
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition duration-300"
      >
        Close
      </button>
    </div>
  </div>
);

const DetailsPage = () => {
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {showModal && <SuccessModal onClose={() => setShowModal(false)} />}
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Passenger Details</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <main className="md:col-span-2">
          <div className="bg-white p-6 rounded-lg shadow">
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <input type="text" placeholder="First Name" className="w-full p-2 border rounded-md text-gray-800" required />
                <input type="text" placeholder="Surname" className="w-full p-2 border rounded-md text-gray-800" required />
              </div>
              <div className="mb-6">
                <p className="text-gray-600 mb-2">Gender</p>
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input type="radio" name="gender" value="male" className="form-radio text-blue-600" />
                    <span className="ml-2 text-gray-700">Male</span>
                  </label>
                  <label className="flex items-center">
                    <input type="radio" name="gender" value="female" className="form-radio text-blue-600" />
                    <span className="ml-2 text-gray-700">Female</span>
                  </label>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <input type="email" placeholder="Email" className="w-full p-2 border rounded-md text-gray-800" required />
                <input type="tel" placeholder="Phone Number" className="w-full p-2 border rounded-md text-gray-800" required />
              </div>
              
              <h3 className="text-xl font-bold mb-4 mt-8 text-gray-800">Add-ons</h3>
              
              <div className="mb-6">
                <label className="block text-gray-600 mb-2">Meal Preference</label>
                <select className="w-full p-2 border rounded-md text-gray-800 bg-white">
                  <option>Vegetarian</option>
                  <option>Non-Vegetarian</option>
                  <option>No Meal</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="flex items-center">
                  <input type="checkbox" className="form-checkbox text-blue-600 h-5 w-5" />
                  <span className="ml-3 text-gray-700">Add Travel Insurance for ₹499</span>
                </label>
              </div>

              <div className="mt-8">
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300">
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </main>

        <aside className="md:col-span-1">
           <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-bold text-lg mb-4">Fare Summary</h3>
            <div className="space-y-2">
                <div className="flex justify-between">
                    <p className="text-gray-600">Base Fare</p>
                    <p className="text-gray-800 font-semibold">₹5,500</p>
                </div>
                <div className="flex justify-between">
                    <p className="text-gray-600">Taxes & Fees</p>
                    <p className="text-gray-800 font-semibold">₹1,200</p>
                </div>
                 <div className="flex justify-between">
                    <p className="text-gray-600">Insurance</p>
                    <p className="text-gray-800 font-semibold">₹499</p>
                </div>
                <div className="border-t pt-4 mt-4">
                   <div className="flex justify-between font-bold text-lg">
                        <p>Total</p>
                        <p>₹7,199</p>
                    </div>
                </div>
            </div>
           </div>
        </aside>
      </div>
    </div>
  );
};

export default DetailsPage;
