import React, { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    email: '',
    phone: '',
    classSeeking: '',
    message: '',
  });

  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
    setSuccess('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { studentName, parentName, email, phone, classSeeking, message } = formData;

    if (!studentName || !parentName || !email || !phone || !classSeeking || !message) {
      setError('Please fill in all fields.');
      return;
    }

    // Simulated form submission
    setSuccess('Your admission inquiry has been submitted successfully!');
    setFormData({
      studentName: '',
      parentName: '',
      email: '',
      phone: '',
      classSeeking: '',
      message: '',
    });

    // Here, you can send data to your backend or an email service
  };

  return (
    <div className='md:mt-35 mt-20'>
    <div className="w-full px-4 py-10 bg-blue-50">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold text-center mb-6 text-blue-800">Admission Enquiry Form</h2>
        
        {error && <p className="text-red-600 mb-4">{error}</p>}
        {success && <p className="text-green-600 mb-4">{success}</p>}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-1 text-gray-700">Student Name</label>
            <input
              type="text"
              name="studentName"
              value={formData.studentName}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter student's full name"
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-700">Parent Name</label>
            <input
              type="text"
              name="parentName"
              value={formData.parentName}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter parent's name"
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-700">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="example@email.com"
            />
          </div>

          <div>
            <label className="block mb-1 text-gray-700">Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter 10-digit phone number"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block mb-1 text-gray-700">Class Seeking Admission To</label>
            <input
              type="text"
              name="classSeeking"
              value={formData.classSeeking}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="e.g., Nursery, Class 1, Class 5..."
            />
          </div>

          <div className="md:col-span-2">
            <label className="block mb-1 text-gray-700">Message / Additional Info</label>
            <textarea
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Any additional information or questions"
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300 font-semibold"
            >
              Submit Admission Enquiry
            </button>
          </div>
        </form>
      </div>
    </div>
    </div>
  );
};

export default ContactForm;
