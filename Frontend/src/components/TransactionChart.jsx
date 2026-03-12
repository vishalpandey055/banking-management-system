import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

function TransactionChart({ data }) {

  const chartData = data.map((tx) => ({
    date: new Date(tx.timestamp).toLocaleDateString(),
    amount: tx.amount
  }));

  return (

    <div className="bg-white rounded-xl shadow-sm p-6">

      <h2 className="text-lg font-semibold mb-4">
        Transaction Analytics
      </h2>

      <ResponsiveContainer width="100%" height={300}>

        <LineChart data={chartData}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="date" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="amount"
            stroke="#2563eb"
            strokeWidth={3}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>

  );

}

export default TransactionChart;