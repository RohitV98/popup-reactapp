import React, { useState, useEffect } from 'react';

const Step3 = ({ formData, updateFormData, prevStep, onClose }) => {
  const [stripe, setStripe] = useState(null);
  const [elements, setElements] = useState(null);
  const [card, setCard] = useState(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(formData.paymentMethod);

  useEffect(() => {
    const initializeStripe = () => {
      const stripeInstance = window.Stripe('pk_test_51O8X8X8X8X8X8X8X8X8X8X8X8X8X8X8X8X8X8X8X8X');
      setStripe(stripeInstance);
      const elementsInstance = stripeInstance.elements();
      const cardElement = elementsInstance.create('card');
      cardElement.mount('#card-element');
      setElements(elementsInstance);
      setCard(cardElement);
    };

    if (selectedPaymentMethod === 'Stripe Card') {
      initializeStripe();
    }
  }, [selectedPaymentMethod]);

  const paymentMethods = [
    { name: 'GPay', icon: '📱', color: '#4285F4' },
    { name: 'Amazon Pay', icon: '🛒', color: '#FF9900' },
    { name: 'Stripe Card', icon: '💳', color: '#6772E5' },
  ];

  const handlePaymentMethodClick = (method) => {
    setSelectedPaymentMethod(method.name);
    updateFormData({ paymentMethod: method.name });
  };

  const handleSubmit = async () => {
    if (!selectedPaymentMethod) {
      alert('Please select a payment method.');
      return;
    }
    if (selectedPaymentMethod === 'Stripe Card') {
      alert('Stripe Card subscription would be created here (backend required).');
    } else if (selectedPaymentMethod === 'GPay' || selectedPaymentMethod === 'Amazon Pay') {
      const paymentRequest = stripe.paymentRequest({
        country: 'US',
        currency: 'usd',
        total: {
          label: 'Monthly Subscription',
          amount: formData.amount * 100,
        },
        requestPayerName: true,
        requestPayerEmail: true,
      });

      paymentRequest.on('paymentmethod', async (ev) => {
        ev.complete('success');
        alert('Payment successful! (Demo)');
      });

      const result = await paymentRequest.canMakePayment();
      if (result) {
        paymentRequest.show();
      } else {
        alert('Payment method not available.');
      }
    }
  };

  return (
    <div>
      <h3 className="text-xl font-semibold mb-5 text-black">Payment Method</h3>
      <div className="mb-6">
        {paymentMethods.map((method) => (
          <button
            key={method.name}
            onClick={() => handlePaymentMethodClick(method)}
            className={`w-full p-4 mb-2 border-2 rounded-lg text-base cursor-pointer transition-all ${
              selectedPaymentMethod === method.name
                ? `bg-[${method.color}] text-white border-[${method.color}]`
                : 'bg-gray-100 text-gray-700 border-gray-300'
            }`}
            onMouseOver={(e) => {
              if (selectedPaymentMethod !== method.name) {
                e.target.style.backgroundColor = method.color;
                e.target.style.color = '#fff';
                e.target.style.borderColor = method.color;
              }
            }}
            onMouseOut={(e) => {
              if (selectedPaymentMethod !== method.name) {
                e.target.style.backgroundColor = '#f8f9fa';
                e.target.style.color = '#333';
                e.target.style.borderColor = '#ddd';
              }
            }}
          >
            {method.icon} {method.name}
          </button>
        ))}
      </div>
      <div id="stripe-form-container" className={`${selectedPaymentMethod === 'Stripe Card' ? 'block' : 'hidden'} mt-5 p-5 bg-gray-100 rounded-lg`}>
        <h4 className="text-base font-semibold mb-4 text-gray-700">Card Details</h4>
        <div id="card-element" className="p-3 border rounded-md bg-white"></div>
      </div>
      <div id="payment-request-button" className="mt-5"></div>
      <div className="flex justify-between mt-6">
        <button onClick={prevStep} className="w-[48%] p-3 bg-gray-200 text-gray-700 border rounded-md font-semibold text-base">
          Back
        </button>
        <button onClick={handleSubmit} className="w-[48%] p-3 bg-yellow-400 text-black rounded-md font-semibold text-base">
          Start Subscription
        </button>
      </div>
    </div>
  );
};

export default Step3;