// UserCard component
// Props: 
// - user → the user object (with name, age, email, profession, contact, id)
// - onDelete → function passed down from App.jsx (through UserList) to delete a user
const UserCard = ({ user, onDelete }) => {
  return (
    <div className="relative bg-white rounded-2xl shadow-lg p-6 transition-all duration-300 hover:shadow-xl border border-gray-100 overflow-hidden group">
      {/* Gradient accent bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>
      
      {/* User avatar/initials */}
      <div className="flex items-center mb-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-semibold text-lg mr-3 shadow-md">
          {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
        </div>
        <div>
          {/* Display the user's name */}
          <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
            {user.name}
          </h3>
          <p className="text-sm text-gray-500">{user.profession}</p>
        </div>
      </div>

      {/* Display all other user details */}
      <div className="space-y-3 border-t border-gray-100 pt-4">
        <div className="flex items-center text-gray-700">
          <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center mr-3 group-hover:bg-blue-100 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-xs text-gray-500">Age</p>
            <p className="font-medium">{user.age} years</p>
          </div>
        </div>
        
        <div className="flex items-center text-gray-700">
          <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center mr-3 group-hover:bg-blue-100 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <div className="truncate">
            <p className="text-xs text-gray-500">Email</p>
            <p className="font-medium truncate">{user.email}</p>
          </div>
        </div>
        
        <div className="flex items-center text-gray-700">
          <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center mr-3 group-hover:bg-blue-100 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
          <div>
            <p className="text-xs text-gray-500">Contact</p>
            <p className="font-medium">{user.contact}</p>
          </div>
        </div>
      </div>

      {/* Delete button */}
      {/* When clicked, calls onDelete with this user's id */}
      <div className="mt-6 pt-4 border-t border-gray-100">
        <button 
          onClick={() => onDelete(user.id)}
          className="w-full flex items-center justify-center py-2 px-4 bg-white text-red-500 font-medium rounded-lg border border-red-200 hover:bg-red-50 transition-all duration-300 hover:shadow-sm group/delete"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 group-hover/delete:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          Remove User
        </button>
      </div>
    </div>
  );
};

export default UserCard;