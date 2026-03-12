import DashboardLayout from "../layouts/DashboardLayout";
import Cards from "../components/Cards";
import { useNavigate } from "react-router-dom";

import {
  FaWallet,
  FaExchangeAlt,
  FaHistory,
  FaArrowDown,
  FaArrowUp,
} from "react-icons/fa";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <DashboardLayout>
      {/* Page Title */}
      <h1 className="text-2xl font-semibold mb-8">Overview</h1>

      {/* Top Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          onClick={() => navigate("/dashboard")}
          className="cursor-pointer transform hover:scale-105 transition duration-200"
        >
          <Cards
            title="Balance"
            value="₹5000"
            icon={<FaWallet />}
            color="text-green-600"
          />
        </div>

        <div
          onClick={() => navigate("/transfer")}
          className="cursor-pointer transform hover:scale-105 transition duration-200"
        >
          <Cards
            title="Transfer Money"
            value="Send Funds"
            icon={<FaExchangeAlt />}
            color="text-blue-600"
          />
        </div>

        <div
          onClick={() => navigate("/transactions")}
          className="cursor-pointer transform hover:scale-105 transition duration-200"
        >
          <Cards
            title="Transactions"
            value="View History"
            icon={<FaHistory />}
            color="text-purple-600"
          />
        </div>
      </div>

      {/* Quick Actions */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        <div
          onClick={() => navigate("/deposit")}
          className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl cursor-pointer transition"
        >
          <div className="flex items-center gap-3">
            <FaArrowDown className="text-green-600 text-xl" />

            <h3 className="font-semibold text-gray-800">Deposit Money</h3>
          </div>

          <p className="text-gray-500 text-sm mt-2">
            Add funds to your account
          </p>
        </div>

        <div
          onClick={() => navigate("/withdraw")}
          className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl cursor-pointer transition"
        >
          <div className="flex items-center gap-3">
            <FaArrowUp className="text-red-500 text-xl" />

            <h3 className="font-semibold text-gray-800">Withdraw Money</h3>
          </div>

          <p className="text-gray-500 text-sm mt-2">Withdraw money securely</p>
        </div>

        <div
          onClick={() => navigate("/transfer")}
          className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl cursor-pointer transition"
        >
          <div className="flex items-center gap-3">
            <FaExchangeAlt className="text-blue-600 text-xl" />

            <h3 className="font-semibold text-gray-800">Transfer Funds</h3>
          </div>

          <p className="text-gray-500 text-sm mt-2">Send money instantly</p>
        </div>
      </div>

      {/* Account Summary */}

      <div className="bg-white rounded-xl shadow-md p-6 mt-10">
        <h2 className="text-lg font-semibold mb-5">Account Summary</h2>

        <div className="grid grid-cols-2 gap-8">
          <div>
            <p className="text-gray-500 text-sm">Account Number</p>

            <p className="font-semibold text-gray-800">ACC123456</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Status</p>

            <p className="text-green-600 font-semibold">Active</p>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}

      <div className="bg-white rounded-xl shadow-md p-6 mt-10">
        <h2 className="text-lg font-semibold mb-5">Recent Transactions</h2>

        <table className="w-full text-sm">
          <thead className="text-left text-gray-500 border-b">
            <tr>
              <th className="pb-3">Account</th>

              <th className="pb-3">Amount</th>

              <th className="pb-3">Status</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b hover:bg-gray-50">
              <td className="py-3">ACC123</td>

              <td className="text-green-600 font-semibold">+ ₹2000</td>

              <td className="text-green-600">Success</td>
            </tr>

            <tr className="hover:bg-gray-50">
              <td className="py-3">ACC456</td>

              <td className="text-red-500 font-semibold">- ₹500</td>

              <td className="text-green-600">Success</td>
            </tr>
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;
