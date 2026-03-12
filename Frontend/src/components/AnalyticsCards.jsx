import { FaArrowUp, FaArrowDown, FaExchangeAlt } from "react-icons/fa";

function AnalyticsCards({ transactions }) {
  const deposits = transactions
    .filter((t) => t.type === "DEPOSIT")
    .reduce((sum, t) => sum + t.amount, 0);

  const withdrawals = transactions
    .filter((t) => t.type === "WITHDRAW")
    .reduce((sum, t) => sum + t.amount, 0);

  const transfers = transactions.filter((t) => t.type === "TRANSFER").length;

  const Card = ({ title, value, icon, color }) => (
    <div className="bg-white shadow-sm rounded-xl p-6 flex justify-between items-center">
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <h3 className="text-xl font-semibold">{value}</h3>
      </div>

      <div className={`text-2xl ${color}`}>{icon}</div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <Card
        title="Total Deposits"
        value={`₹${deposits}`}
        icon={<FaArrowUp />}
        color="text-green-600"
      />

      <Card
        title="Total Withdrawals"
        value={`₹${withdrawals}`}
        icon={<FaArrowDown />}
        color="text-red-600"
      />

      <Card
        title="Transfers"
        value={transfers}
        icon={<FaExchangeAlt />}
        color="text-blue-600"
      />
    </div>
  );
}

export default AnalyticsCards;
