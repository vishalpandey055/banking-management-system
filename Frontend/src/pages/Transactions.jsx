import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { getTransactions } from "../services/transactionService";
import { FaHistory, FaSearch } from "react-icons/fa";
import toast from "react-hot-toast";

function Transactions() {

  const [transactions, setTransactions] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [loading, setLoading] = useState(false);

  const accountNumber = localStorage.getItem("accountNumber");

  useEffect(() => {
    fetchTransactions();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [search, typeFilter, transactions]);

  const fetchTransactions = async () => {

    try {

      setLoading(true);

      const res = await getTransactions(accountNumber);

      setTransactions(res.data);

    } catch (error) {

      console.error(error);
      toast.error("Failed to load transactions");

    } finally {

      setLoading(false);

    }

  };

  const applyFilters = () => {

    let data = [...transactions];

    if (typeFilter !== "ALL") {
      data = data.filter(tx => tx.type === typeFilter);
    }

    if (search) {
      data = data.filter(tx =>
        tx.fromAccount?.includes(search) ||
        tx.toAccount?.includes(search)
      );
    }

    setFiltered(data);

  };

  const getAmountColor = (type) => {

    if (type === "DEPOSIT") return "text-green-600";
    if (type === "WITHDRAW") return "text-red-600";

    return "text-blue-600";

  };

  const getStatusStyle = (status) => {

    if (status === "SUCCESS")
      return "bg-green-100 text-green-700";

    if (status === "FAILED")
      return "bg-red-100 text-red-700";

    return "bg-yellow-100 text-yellow-700";

  };

  return (

    <DashboardLayout>

      <div className="p-8">

        {/* HEADER */}

        <div className="flex justify-between items-center mb-8">

          <div className="flex items-center gap-3">

            <FaHistory className="text-blue-600 text-2xl" />

            <h1 className="text-2xl font-semibold">
              Transaction History
            </h1>

          </div>

        </div>

        {/* FILTERS */}

        <div className="flex flex-wrap gap-4 mb-6">

          <div className="flex items-center bg-white border rounded-lg px-3 py-2 shadow-sm">

            <FaSearch className="text-gray-400 mr-2"/>

            <input
              placeholder="Search account..."
              value={search}
              onChange={(e)=>setSearch(e.target.value)}
              className="outline-none text-sm"
            />

          </div>

          <select
            value={typeFilter}
            onChange={(e)=>setTypeFilter(e.target.value)}
            className="border rounded-lg px-4 py-2 bg-white shadow-sm text-sm"
          >
            <option value="ALL">All</option>
            <option value="DEPOSIT">Deposit</option>
            <option value="WITHDRAW">Withdraw</option>
            <option value="TRANSFER">Transfer</option>
          </select>

        </div>

        {/* TABLE CARD */}

        <div className="bg-white rounded-2xl shadow-md overflow-x-auto">

          <table className="w-full text-sm">

            <thead className="bg-gray-50 text-gray-600">

              <tr>

                <th className="p-4 text-left">From</th>
                <th className="p-4 text-left">To</th>
                <th className="p-4 text-left">Amount</th>
                <th className="p-4 text-left">Type</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Date</th>

              </tr>

            </thead>

            <tbody>

              {loading ? (

                <tr>

                  <td colSpan="6" className="text-center py-12 text-gray-500">
                    Loading transactions...
                  </td>

                </tr>

              ) : filtered.length === 0 ? (

                <tr>

                  <td colSpan="6" className="text-center py-12 text-gray-500">
                    No transactions found
                  </td>

                </tr>

              ) : (

                filtered.map((tx, index) => (

                  <tr
                    key={index}
                    className="border-t hover:bg-gray-50 transition"
                  >

                    <td className="p-4">
                      {tx.fromAccount || "-"}
                    </td>

                    <td className="p-4">
                      {tx.toAccount || "-"}
                    </td>

                    <td className={`p-4 font-semibold ${getAmountColor(tx.type)}`}>
                      ₹ {tx.amount}
                    </td>

                    <td className="p-4 font-medium">
                      {tx.type}
                    </td>

                    <td className="p-4">

                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(tx.status)}`}>
                        {tx.status}
                      </span>

                    </td>

                    <td className="p-4 text-gray-500 text-xs">
                      {new Date(tx.timestamp).toLocaleString()}
                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </DashboardLayout>

  );

}

export default Transactions;