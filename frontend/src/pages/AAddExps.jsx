import React, { useState } from 'react';
import ExepenseSidebar from '../Components/ExepenseSidebar';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const AAddExps = () => {


  const [formdata, setFormdata] = useState({
    name: '',
    description: '',
    category: '',
    amount: '',
    date: '',
    responsiblePerson: '',
    notes: '',
    phone: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;


    if (name === 'amount' && isNaN(value)) {
      toast.error('Amount must be a numeric value.');
      return;
    }

    if ((name === 'name' || name === 'responsiblePerson') && /[^a-zA-Z\s]/.test(value)) {
      toast.error('Name fields may only include letters and spaces.');
      return;
    }

    if (name === 'phone' && !/^\d*$/.test(value)) {
      toast.error('Contact number must contain only digits.');
      return;
    }




    setFormdata(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formdata.phone.length !== 10) {
      toast.error('Contact number must be exactly 10 digits.');
      return;
    }

    try {
      const response = await axios.post('http://localhost:5000/api/Expenses/createExpenses', formdata);
      console.log(response.data);
      toast.success('Expense record submitted successfully.');
      setFormdata({
        name: '',
        description: '',
        category: '',
        amount: '',
        date: '',
        responsiblePerson: '',
        notes: '',
        phone: '',
      });
    } catch (error) {
      console.error('Error adding Expenses:', error);
      if (error.response && error.response.status === 400) {
        toast.error('Failed to add expenses');
      } else {
        toast.error('Failed to add expenses');
      }
    }
  };




  return (
    <div className="bg-gradient-to-r from-[#9f1d1d] to-[#1b0d0d] h-screen w-full">
      <ExepenseSidebar />


      <div className="form_wrapper bg-black-500 bg-opacity-25 w-full max-w-md p-6 mx-auto my-8 shadow-md rounded-lg border border-600">
        <div className="title_container text-center mb-6">
          <h2 className="text-xl font-extrabold text-white">Add Expense</h2>
        </div>
        <div className="row">
          <div>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                value={formdata.name}
                onChange={handleChange}
                placeholder="Payee"
                required
                className="w-full p-2 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-300"
              />
              <input
                type="text"
                value={formdata.description}
                onChange={handleChange}
                name="description"
                placeholder="Description"
                required
                className="w-full p-2 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-300"
              />
              <select
                name="category"
                value={formdata.category}
                onChange={handleChange}
                required
                className="w-full p-2 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-300"
              >
                <option value="" disabled>Select a category</option>
                <option value="Marketing and Advertising">Marketing and Advertising</option>
                <option value="Research & Development">Research & Development</option>
                <option value="Sales and Distribution">Sales and Distribution</option>
                <option value="IT and Software">IT and Software</option>
                <option value="Software Subscriptions">Software Subscriptions</option>
                <option value="Hardware and Equipment">Hardware and Equipment</option>
                <option value="Cloud Services">Cloud Services</option>
                <option value="IT Support and Maintenance">IT Support and Maintenance</option>
                <option value="Internet and Connectivity">Internet and Connectivity</option>
                <option value="Cybersecurity">Cybersecurity</option>
                <option value="Entertainment and Hospitality">Entertainment and Hospitality</option>
                <option value="Travel and Logistics">Travel and Logistics</option>

              </select>

              <input
                type="number"
                name="amount"
                value={formdata.amount}
                onChange={handleChange}
                placeholder="Amount"
                required
                className="w-full p-2 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-300"
              />
              <input
                type="date"
                name="date"
                value={formdata.date}
                onChange={handleChange}
                required
                className="w-full p-2 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-300"
              />
              <input
                type="text"
                name="responsiblePerson"
                value={formdata.responsiblePerson}
                onChange={handleChange}
                placeholder="Responsible Person"
                required
                className="w-full p-2 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-300"
              />
              <input
                type="text"
                name="notes"
                value={formdata.notes}
                onChange={handleChange}
                placeholder="Notes"
                required
                className="w-full p-2 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-300"
              />
              <input
                type="text"
                name="phone"
                value={formdata.phone}
                onChange={handleChange}
                placeholder="Contact Number"
                required
                className="w-full p-2 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"

              />

              <input
                type="submit"
                value="Submit Expense"
                className="w-full p-2 bg-red-700 text-white font-semibold rounded-md cursor-pointer hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-300"
              />
            </form>
          </div>
        </div>
      </div>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar
        closeButton={false}
        toastClassName="custom-toast"
      />
    </div>





  );
};

export default AAddExps;