import React, { useState } from 'react';

const Contact = () => {
  const [email, setEmail] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you! I will contact you at: ${email}`);
  };

  return (
    <section className="my-12 p-6 bg-blue-50 rounded-lg">
      <h2 className="text-3xl font-semibold text-blue-600">Contact Me</h2>
      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
        <input 
          type="email" 
          placeholder="Enter your email" 
          className="p-2 border rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required 
        />
        <button type="submit" className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition">
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Contact;
