import React from 'react';

const Step2 = ({ formData, updateFormData, prevStep, nextStep }) => {
  const handleInputChange = (e) => {
    updateFormData({ [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    if (!formData.name.trim() || !formData.mobile.trim() || !formData.email.trim() || !formData.city.trim() || !formData.pincode.trim()) {
      alert('Please fill in all fields.');
      return;
    }
    nextStep();
  };

  return (
    <div>
      <h3 className="text-xl font-semibold mb-5 text-black">Personal Details</h3>
      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={formData.name}
        onChange={handleInputChange}
        className="w-full p-3 mb-3 border rounded-md text-sm"
      />
      <input
        type="tel"
        name="mobile"
        placeholder="Mobile Number"
        value={formData.mobile}
        onChange={handleInputChange}
        className="w-full p-3 mb-3 border rounded-md text-sm"
      />
      <input
        type="email"
        name="email"
        placeholder="Email Address"
        value={formData.email}
        onChange={handleInputChange}
        className="w-full p-3 mb-3 border rounded-md text-sm"
      />
      <input
        type="text"
        name="city"
        placeholder="City"
        value={formData.city}
        onChange={handleInputChange}
        className="w-full p-3 mb-3 border rounded-md text-sm"
      />
      <input
        type="text"
        name="pincode"
        placeholder="Pincode"
        value={formData.pincode}
        onChange={handleInputChange}
        className="w-full p-3 mb-4 border rounded-md text-sm"
      />
      <div className="flex justify-between">
        <button onClick={prevStep} className="w    	    
        w-1/2 p-3 bg-gray-200 text-gray-700 border rounded-md font-semibold text-base">
          Back
        </button>
        <button onClick={handleNext} className="w-1/2 p-3 bg-yellow-400 text-black rounded-md font-semibold text-base">
          Next
        </button>
      </div>
    </div>
  );
};

export default Step2;