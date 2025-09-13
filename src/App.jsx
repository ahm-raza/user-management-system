// Import React (needed for JSX to work)
import React from "react";

// Import child components
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";

// Import useState hook from React
// useState lets us create and manage state (data that changes) inside a component
import { useState } from "react";

const App = () => {
  // State to hold all users
  // - users = current value (starts as an empty array [])
  // - setUsers = function to update the users array
  const [users, setUsers] = useState([]);

  // Function to add a new user
  // - Receives "user" data (from UserForm)
  // - Adds it into the users array with a unique id
  const addUser = (user) => {
    setUsers([...users, { ...user, id: Date.now() }]); 
    // Spread operator (...) copies existing users
    // Add new user object at the end, with a unique id
  };

  // Function to delete a user by id
  // - Receives "id" of the user we want to remove
  // - Filters out that user and updates the users array
  const deleteUser = (id) => {
    setUsers(users.filter(user => user.id !== id));
    // Keep all users except the one with this id
  };

  // JSX (UI layout) returned by the component
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Page title */}
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">
          User Management System
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Render the form for adding new users */}
          {/* Pass addUser function as "onSubmit" prop */}
          <UserForm onSubmit={addUser} />

          {/* Render the list of users */}
          {/* Pass users array + deleteUser function as props */}
          <UserList users={users} onDelete={deleteUser} />
        </div>
      </div>
    </div>
  );
};

export default App;