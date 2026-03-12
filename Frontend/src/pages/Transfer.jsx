import { useState } from "react";
import { transferMoney } from "../services/accountService";
import DashboardLayout from "../layouts/DashboardLayout";
import { FaExchangeAlt, FaUniversity, FaMoneyBillWave } from "react-icons/fa";

function Transfer() {

  const [form, setForm] = useState({
    fromAccount: "",
    toAccount: "",
    amount: ""
  });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  const submit = async (e) => {

    e.preventDefault();

    try {

      await transferMoney(form);

      alert("Transfer Successful");

      setForm({
        fromAccount: "",
        toAccount: "",
        amount: ""
      });

    } catch {

      alert("Transfer Failed");

    }

  };

  return (

    <DashboardLayout>

      <div className="flex justify-center items-center mt-10 px-4">

        <div className="bg-white shadow-2xl rounded-2xl w-full max-w-md overflow-hidden">

          {/* HEADER */}
          <div className="bg-gradient-to-r from-blue-500 to-indigo-700 p-6 text-white flex items-center gap-3">

            <FaExchangeAlt className="text-3xl"/>

            <div>
              <h2 className="text-xl font-semibold">
                Transfer Money
              </h2>

              <p className="text-sm text-blue-100">
                Send money securely between accounts
              </p>
            </div>

          </div>

          {/* FORM */}
          <div className="p-6">

            <form onSubmit={submit} className="space-y-5">

              {/* FROM ACCOUNT */}
              <div>

                <label className="text-sm text-gray-600">
                  From Account
                </label>

                <div className="relative mt-1">

                  <FaUniversity className="absolute top-4 left-3 text-gray-400"/>

                  <input
                    type="text"
                    name="fromAccount"
                    value={form.fromAccount}
                    onChange={handleChange}
                    placeholder="Enter sender account"
                    required
                    className="border border-gray-300 rounded-lg pl-10 pr-3 py-3 w-full
                    focus:outline-none focus:ring-2 focus:ring-blue-500
                    focus:border-blue-500 transition"
                  />

                </div>

              </div>

              {/* TO ACCOUNT */}
              <div>

                <label className="text-sm text-gray-600">
                  To Account
                </label>

                <div className="relative mt-1">

                  <FaUniversity className="absolute top-4 left-3 text-gray-400"/>

                  <input
                    type="text"
                    name="toAccount"
                    value={form.toAccount}
                    onChange={handleChange}
                    placeholder="Enter receiver account"
                    required
                    className="border border-gray-300 rounded-lg pl-10 pr-3 py-3 w-full
                    focus:outline-none focus:ring-2 focus:ring-blue-500
                    focus:border-blue-500 transition"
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
                    name="amount"
                    value={form.amount}
                    onChange={handleChange}
                    placeholder="Enter amount"
                    required
                    className="border border-gray-300 rounded-lg pl-10 pr-3 py-3 w-full
                    focus:outline-none focus:ring-2 focus:ring-blue-500
                    focus:border-blue-500 transition"
                  />

                </div>

              </div>

              {/* BUTTON */}
              <button
                className="w-full py-3 rounded-lg text-white font-semibold
                bg-gradient-to-r from-blue-500 to-indigo-700
                hover:from-blue-600 hover:to-indigo-800
                transition duration-300 transform hover:scale-[1.02]
                shadow-md"
              >
                Transfer Money
              </button>

            </form>

          </div>

        </div>

      </div>

    </DashboardLayout>

  );

}

export default Transfer;