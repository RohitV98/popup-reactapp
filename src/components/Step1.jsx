import React, { useState } from 'react';

const Step1 = ({ formData, updateFormData, nextStep }) => {
  const [selectedAmount, setSelectedAmount] = useState(formData.amount);
  const [selectedCitizenship, setSelectedCitizenship] = useState(formData.citizenship);

  const handleAmountClick = (amount) => {
    setSelectedAmount(amount);
    updateFormData({ amount });
  };

  const handleCustomAmount = (e) => {
    const value = parseInt(e.target.value) || null;
    setSelectedAmount(value);
    updateFormData({ amount: value });
  };

  const handleCitizenshipClick = (citizenship) => {
    setSelectedCitizenship(citizenship);
    updateFormData({ citizenship });
  };

  const handleNext = () => {
    if (!selectedAmount || !selectedCitizenship) {
      alert('Please select an amount and citizenship.');
      return;
    }
    nextStep();
  };

  return (
    <div>
      <h3 className="text-xl font-semibold mb-5 text-black">Investment Details</h3>
      <div className="flex gap-3 mb-3">
        {[1000, 2000, 5000].map((val) => (
          <button
            key={val}
            onClick={() => handleAmountClick(val)}
            className={`px-4 py-2 border rounded-md ${
              selectedAmount === val ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'
            }`}
          >
            ${val}
          </button>
        ))}
      </div>
      <input
        type="number"
        placeholder="Custom Amount ($)"
        value={selectedAmount && !['1000', '2000', '5000'].includes(selectedAmount.toString()) ? selectedAmount : ''}
        onChange={handleCustomAmount}
        className="w-full p-3 mb-4 border rounded-md text-sm"
      />
      <div className="font-semibold mb-2 text-sm">Citizenship:</div>
      <div className="flex gap-3 mb-4">
        {['Indian', 'Foreigner'].map((opt) => (
          <button
            key={opt}
            onClick={() => handleCitizenshipClick(opt)}
            className={`px-4 py-2 border rounded-md ${
              selectedCitizenship === opt ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
      <button onClick={handleNext} className="w-full p-3 bg-yellow-400 text-black rounded-md font-semibold text-base">
        Next
      </button>
    </div>
  );
};

export default Step1;