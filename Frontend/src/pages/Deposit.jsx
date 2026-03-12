import { useState } from "react";
import { depositMoney } from "../services/accountService";
import DashboardLayout from "../layouts/DashboardLayout";
import { FaMoneyBillWave, FaUniversity } from "react-icons/fa";

function Deposit() {

  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");

  const submit = async (e) => {

    e.preventDefault();

    try {

      await depositMoney(accountNumber, amount);

      alert("Deposit Successful");

      setAccountNumber("");
      setAmount("");

    } catch {

      alert("Deposit Failed");

    }

  };

  return (

    <DashboardLayout>

      <div className="flex justify-center items-center mt-10 px-4">

        <div className="bg-white shadow-2xl rounded-2xl w-full max-w-md overflow-hidden">

          {/* HEADER */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-700 p-6 text-white flex items-center gap-3">

            <FaMoneyBillWave className="text-3xl"/>

            <div>
              <h2 className="text-xl font-semibold">
                Deposit Money
              </h2>

              <p className="text-sm text-green-100">
                Securely add money to your account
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
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    placeholder="Enter account number"
                    required
                    className="border border-gray-300 rounded-lg pl-10 pr-3 py-3 w-full
                    focus:outline-none focus:ring-2 focus:ring-green-500
                    focus:border-green-500 transition"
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
                    focus:outline-none focus:ring-2 focus:ring-green-500
                    focus:border-green-500 transition"
                  />

                </div>

              </div>

              {/* BUTTON */}
              <button
                className="w-full py-3 rounded-lg text-white font-semibold
                bg-gradient-to-r from-green-500 to-emerald-700
                hover:from-green-600 hover:to-emerald-800
                transition duration-300 transform hover:scale-[1.02]
                shadow-md"
              >
                Deposit Money
              </button>

            </form>

          </div>

        </div>

      </div>

    </DashboardLayout>

  );

}

export default Deposit;