// Import UserCard component (to display individual user details)
import UserCard from "./UserCard"

// UserList component
// Props:
// - users → array of all users (from App.jsx)
// - onDelete → function to delete a user, passed down from App.jsx
const UserList = ({ users, onDelete }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
      {/* Show number of users */}
      <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        Users ({users.length})
      </h2>

      {/* Conditional rendering:
          - If no users → show a message
          - Else → map through users array and render a UserCard for each */}
      {users.length === 0 ? (
        <div className="text-center py-10 bg-gray-50 rounded-lg">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-gray-500">No users added yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {users.map(user => (
            // For each user in the array:
            // - Pass user object as prop to UserCard
            // - Pass onDelete function so each card can delete itself
            // - key={user.id} helps React track list items efficiently
            <UserCard 
              key={user.id} 
              user={user} 
              onDelete={onDelete} 
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default UserList