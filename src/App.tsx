// src/pages/Signup.tsx
import React, { useState } from 'react';

export default function Signup() {
  const [role, setRole] = useState<'buyer' | 'seller' | ''>('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    questions: {},
  });

  const buyerQuestions = [
    {
      id: 'budget',
      question: 'What is your acquisition budget?',
      options: ['<$500K', '$500K-$1M', '$1M-$5M', '$5M+'],
    },
    {
      id: 'industry',
      question: 'Preferred industries?',
      options: ['Tech', 'Retail', 'Healthcare', 'Manufacturing'],
    },
    {
      id: 'timeline',
      question: 'When are you looking to buy?',
      options: ['Immediately', '3-6 months', '6-12 months', 'More than a year'],
    },
  ];

  const sellerQuestions = [
    {
      id: 'valuation',
      question: 'What is your business valuation?',
      options: ['<$500K', '$500K-$1M', '$1M-$5M', '$5M+'],
    },
    {
      id: 'reason',
      question: 'Reason for selling?',
      options: ['Retirement', 'New venture', 'Financial reasons', 'Other'],
    },
    {
      id: 'timeline',
      question: 'How soon do you want to sell?',
      options: ['Immediately', '3-6 months', '6-12 months', 'More than a year'],
    },
  ];

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleQuestionChange = (qId: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      questions: {
        ...prev.questions,
        [qId]: value,
      },
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData); // send this to backend API
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl p-8">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          {role
            ? `Signup as ${role.charAt(0).toUpperCase() + role.slice(1)}`
            : 'Create Your Account'}
        </h1>

        {!role ? (
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => setRole('buyer')}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
            >
              I’m a Buyer
            </button>
            <button
              onClick={() => setRole('seller')}
              className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
            >
              I’m a Seller
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name"
                className="border p-3 rounded-lg w-full"
                onChange={(e) => handleChange('firstName', e.target.value)}
              />
              <input
                type="text"
                placeholder="Last Name"
                className="border p-3 rounded-lg w-full"
                onChange={(e) => handleChange('lastName', e.target.value)}
              />
            </div>
            <input
              type="email"
              placeholder="Email Address"
              className="border p-3 rounded-lg w-full"
              onChange={(e) => handleChange('email', e.target.value)}
            />

            {/* Onboarding Questions */}
            {(role === 'buyer' ? buyerQuestions : sellerQuestions).map((q) => (
              <div key={q.id}>
                <p className="font-medium mb-2">{q.question}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt) => (
                    <label
                      key={opt}
                      className={`border rounded-lg p-3 cursor-pointer hover:bg-blue-50 transition ${
                        formData.questions[q.id] === opt
                          ? 'border-blue-500 bg-blue-50'
                          : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name={q.id}
                        value={opt}
                        className="hidden"
                        onChange={() => handleQuestionChange(q.id, opt)}
                      />
                      {opt}
                    </label>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex justify-between items-center">
              <button
                type="button"
                onClick={() => setRole('')}
                className="text-gray-500 hover:underline"
              >
                ← Back
              </button>
              <button
                type="submit"
                className="bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition"
              >
                Continue
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
