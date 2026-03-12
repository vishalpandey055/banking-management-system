import { useState } from "react";
import { withdrawMoney } from "../services/accountService";
import DashboardLayout from "../layouts/DashboardLayout";
import { FaMoneyBillWave, FaUniversity } from "react-icons/fa";

function Withdraw() {

  const [account, setAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {

    e.preventDefault();
    setLoading(true);

    try {

      await withdrawMoney(account, amount);

      alert("Withdraw Successful");

      setAccount("");
      setAmount("");

    } catch (err) {

      console.error(err);
      alert("Withdraw Failed");

    } finally {

      setLoading(false);

    }

  };

  return (

    <DashboardLayout>

      <div className="flex justify-center items-center mt-10 px-4">

        <div className="bg-white shadow-2xl rounded-2xl w-full max-w-md overflow-hidden">

          {/* HEADER */}
          <div className="bg-gradient-to-r from-red-500 to-rose-700 p-6 text-white flex items-center gap-3">

            <FaMoneyBillWave className="text-3xl"/>

            <div>
              <h2 className="text-xl font-semibold">
                Withdraw Money
              </h2>

              <p className="text-sm text-red-100">
                Securely withdraw funds from your account
              </p>
            </div>

          </div>

          {/* FORM */}
          <div className="p-6">

            <form onSubmit={submit} className="space-y-5">

              {/* ACCOUNT NUMBER */}
              <div>

                <label className="text-sm text-gray-600">
                  Account Number
                </label>

                <div className="relative mt-1">

                  <FaUniversity className="absolute top-4 left-3 text-gray-400"/>

                  <input
                    value={account}
                    onChange={(e) => setAccount(e.target.value)}
                    placeholder="Enter account number"
                    required
                    className="border border-gray-300 rounded-lg pl-10 pr-3 py-3 w-full
                    focus:outline-none focus:ring-2 focus:ring-red-500
                    focus:border-red-500 transition"
                  />

                </div>

              </div>

              {/* AMOUNT */}
              <div>

                <label className="text-sm text-gray-600">
                  Amount
                </label>

                <div className="relative mt-1">

                  <FaMoneyBillWave className="absolute top-4 left-3 text-gray-400"/>

                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter amount"
                    required
                    className="border border-gray-300 rounded-lg pl-10 pr-3 py-3 w-full
                    focus:outline-none focus:ring-2 focus:ring-red-500
                    focus:border-red-500 transition"
                  />

                </div>

              </div>

              {/* BUTTON */}
              <button
                disabled={loading}
                className={`w-full py-3 rounded-lg text-white font-semibold transition duration-300 shadow-md
                ${loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-red-500 to-rose-700 hover:from-red-600 hover:to-rose-800 transform hover:scale-[1.02]"
                }`}
              >
                {loading ? "Processing..." : "Withdraw Money"}
              </button>

            </form>

          </div>

        </div>

      </div>

    </DashboardLayout>

  );

}

export default Withdraw;