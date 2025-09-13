import { useState } from "react";

// Define the UserForm component
// Props: receives "onSubmit" function from App.jsx
const UserForm = ({ onSubmit }) => {

  // State to hold form input values
  // formData is an object with fields: name, age, email, profession, contact
  // setFormData updates this state when inputs change
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    profession: "",
    contact: "",
  });
  // Initial values are empty strings → makes the inputs "controlled components"

  // Function to handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target; // Get the input's name and its current value

    setFormData({
      ...formData,   // Copy existing fields so they are not erased
      [name]: value, // Update only the changed field
    });
  };

  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();        // Prevent page reload on form submit
    onSubmit(formData);        // Send form data to parent (App.jsx)
    console.log(formData);     // Debug: log current form values in console

    // Reset form inputs after submission (clear the form)
    setFormData({
      name: "",
      age: "",
      email: "",
      profession: "",
      contact: "",
    });
  };

  // JSX (form layout)
  return (
    <form 
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-lg border border-gray-100"
    >
      <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
        Add New User
      </h2>

      {/* Name input */}
      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-medium mb-1">Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          placeholder="Enter full name"
        />
      </div>

      {/* Age input */}
      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-medium mb-1">Age:</label>
        <input
          type="number"
          name="age"
          value={formData.age}
          onChange={handleChange}
          required
          min="1"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          placeholder="Enter age"
        />
      </div>

      {/* Email input */}
      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-medium mb-1">Email:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          placeholder="Enter email address"
        />
      </div>

      {/* Profession input */}
      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-medium mb-1">Profession:</label>
        <input
          type="text"
          name="profession"
          value={formData.profession}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          placeholder="Enter profession"
        />
      </div>

      {/* Contact input */}
      <div className="mb-6">
        <label className="block text-gray-700 text-sm font-medium mb-1">Contact Info:</label>
        <input
          type="text"
          name="contact"
          value={formData.contact}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          placeholder="Enter phone number"
        />
      </div>

      {/* Submit button */}
      <button 
        type="submit" 
        className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition duration-300 transform hover:-translate-y-1"
      >
        Add User
      </button>
    </form>
  );
};

export default UserForm;