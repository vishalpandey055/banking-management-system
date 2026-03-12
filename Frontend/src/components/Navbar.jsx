import { FaUserCircle, FaSignOutAlt, FaBell } from "react-icons/fa";

function Navbar() {

  const logout = () => {
    localStorage.removeItem("token");
    window.location = "/";
  };

  return (

    <div className="bg-gradient-to-r from-indigo-700 via-blue-700 to-blue-900 text-white shadow-lg px-8 py-4 flex justify-between items-center">

      {/* LEFT SIDE */}
      <div className="flex items-center gap-3">

        <h1 className="text-xl font-bold tracking-wide">
          Banking Dashboard
        </h1>

      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-6">

        {/* Notification */}
        <div className="relative cursor-pointer">

          <FaBell className="text-white text-lg hover:text-yellow-300 transition"/>

          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full px-1">
            3
          </span>

        </div>

        {/* Welcome */}
        <span className="text-sm hidden md:block">
          Welcome, <span className="font-semibold">Vishal</span>
        </span>

        {/* Avatar */}
        <div className="relative">

          <FaUserCircle
            size={34}
            className="text-white hover:text-yellow-300 transition cursor-pointer"
          />

          <span className="absolute bottom-0 right-0 h-3 w-3 bg-green-400 border-2 border-blue-900 rounded-full"></span>

        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="flex items-center gap-2 bg-red-500/90 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-600 transition shadow-md"
        >
          <FaSignOutAlt />
          Logout
        </button>

      </div>

    </div>

  );

}

export default Navbar;