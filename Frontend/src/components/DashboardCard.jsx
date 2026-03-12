import { useNavigate } from "react-router-dom";

function DashboardCard({ title, subtitle, icon, color, link }) {

  const navigate = useNavigate();

  return (

    <div
      onClick={() => navigate(link)}
      className="bg-white rounded-xl shadow-md p-6 flex justify-between items-center cursor-pointer hover:shadow-xl transition"
    >

      <div>
        <p className="text-gray-500">{title}</p>

        <h2 className={`text-2xl font-semibold ${color}`}>
          {subtitle}
        </h2>
      </div>

      <div className="text-3xl">
        {icon}
      </div>

    </div>

  );
}

export default DashboardCard;