import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaMoneyBillWave,
  FaExchangeAlt,
  FaHistory,
  FaSignOutAlt
} from "react-icons/fa";

function Sidebar() {

  const logout = () => {
    localStorage.removeItem("token");
    window.location = "/";
  };

  const linkStyle =
    "flex items-center gap-3 px-5 py-3 rounded-lg text-gray-300 hover:bg-blue-700 hover:text-white transition";

  const activeStyle =
    "bg-blue-700 text-white";

  return (

    <div className="w-64 min-h-screen bg-gradient-to-b from-gray-900 to-blue-900 text-white flex flex-col justify-between">

      {/* TOP */}
      <div>

        {/* LOGO */}
        <div className="p-6 text-xl font-bold border-b border-blue-800">
          💳 Bank System
        </div>

        {/* MENU */}
        <nav className="p-4 space-y-2">

          <NavLink
            to="/dashboard"
            className={({isActive}) => `${linkStyle} ${isActive ? activeStyle : ""}`}
          >
            <FaHome />
            Dashboard
          </NavLink>

          <NavLink
            to="/deposit"
            className={({isActive}) => `${linkStyle} ${isActive ? activeStyle : ""}`}
          >
            <FaMoneyBillWave />
            Deposit
          </NavLink>

          <NavLink
            to="/withdraw"
            className={({isActive}) => `${linkStyle} ${isActive ? activeStyle : ""}`}
          >
            <FaMoneyBillWave />
            Withdraw
          </NavLink>

          <NavLink
            to="/transfer"
            className={({isActive}) => `${linkStyle} ${isActive ? activeStyle : ""}`}
          >
            <FaExchangeAlt />
            Transfer
          </NavLink>

          <NavLink
            to="/transactions"
            className={({isActive}) => `${linkStyle} ${isActive ? activeStyle : ""}`}
          >
            <FaHistory />
            Transactions
          </NavLink>

        </nav>

      </div>

      {/* LOGOUT */}
      <div className="p-4 border-t border-blue-800">

        <button
          onClick={logout}
          className="flex items-center gap-3 w-full px-5 py-3 rounded-lg text-gray-300 hover:bg-red-600 hover:text-white transition"
        >
          <FaSignOutAlt />
          Logout
        </button>

      </div>

    </div>

  );

}

export default Sidebar;