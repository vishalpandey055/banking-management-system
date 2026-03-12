import { useState } from "react";
import { createAccount } from "../services/accountService";
import DashboardLayout from "../layouts/DashboardLayout";

function CreateAccount() {

  const [userId, setUserId] = useState("");
  const [initialBalance, setInitialBalance] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();

    if (!userId || !initialBalance) {
      alert("Please enter User ID and Initial Balance");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        userId: Number(userId),
        initialBalance: Number(initialBalance)
      };

      await createAccount(payload);

      alert("Account created successfully");

      setUserId("");
      setInitialBalance("");

    } catch (error) {

      console.error("Create account error:", error);

      if (error.response?.status === 403) {
        alert("Unauthorized request. Please login again.");
      } else {
        alert("Failed to create account");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>

      <div className="flex justify-center items-center min-h-[80vh]">

        <div className="bg-white shadow-xl rounded-xl p-8 w-[420px]">

          <h2 className="text-xl font-bold mb-6 text-center">
            Create Account
          </h2>

          <form onSubmit={submit} className="space-y-4">

            <div>
              <label className="block text-sm text-gray-600 mb-1">
                User ID
              </label>

              <input
                type="number"
                placeholder="Enter user id"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Initial Balance
              </label>

              <input
                type="number"
                placeholder="Enter balance"
                value={initialBalance}
                onChange={(e) => setInitialBalance(e.target.value)}
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
            >
              {loading ? "Creating..." : "Create Account"}
            </button>

          </form>

        </div>

      </div>

    </DashboardLayout>
  );
}

export default CreateAccount;