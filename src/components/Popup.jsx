import React, { useState } from 'react';
import Step1 from './Step1';
import Step2 from './Step2';
import Step3 from './Step3';

const Popup = ({ onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    amount: null,
    citizenship: null,
    name: '',
    mobile: '',
    email: '',
    city: '',
    pincode: '',
    paymentMethod: null,
  });

  const updateStep = (step) => {
    setCurrentStep(step);
  };

  const updateFormData = (newData) => {
    setFormData({ ...formData, ...newData });
  };

  return (
    <div className="bg-transparent min-h-[700px] max-w-[900px] w-[90%] flex gap-10 items-stretch relative">
      <button
        onClick={onClose}
        className="absolute top-4 right-5 text-3xl cursor-pointer text-gray-700 bg-transparent border-none z-10"
      >
        &times;
      </button>
      <div className="flex-1 bg-gray-900 flex flex-col justify-between items-center text-center text-white h-[500px] rounded-xl overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80"
          alt="Banner"
          className="w-full h-[320px] object-cover rounded-t-xl"
        />
        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-4">Start Your Investment Journey</h2>
          <p className="text-base leading-6 text-gray-300">
            Join thousands of investors building wealth through smart monthly deposits. Start with just $10/month.
          </p>
        </div>
      </div>
      <div className="flex-1 bg-white p-8 rounded-xl h-[500px] flex flex-col justify-center">
        <div className="flex justify-center mb-8 gap-3">
          {[1, 2, 3].map((step) => (
            <div
              key={step}
              className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-bold ${
                step <= currentStep ? 'bg-yellow-400 border-yellow-400 text-black' : 'border-gray-300 text-gray-500'
              }`}
            >
              {step}
            </div>
          ))}
        </div>
        <div className="flex-1">
          {currentStep === 1 && <Step1 formData={formData} updateFormData={updateFormData} nextStep={() => updateStep(2)} />}
          {currentStep === 2 && (
            <Step2 formData={formData} updateFormData={updateFormData} prevStep={() => updateStep(1)} nextStep={() => updateStep(3)} />
          )}
          {currentStep === 3 && (
            <Step3 formData={formData} updateFormData={updateFormData} prevStep={() => updateStep(2)} onClose={onClose} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Popup;