function Cards({ title, value, icon, color }) {

  return (

    <div className="bg-white rounded-xl shadow-md p-6 flex justify-between items-center cursor-pointer hover:shadow-xl transition">

      <div>

        <p className="text-gray-500 text-sm mb-1">
          {title}
        </p>

        <h2 className={`text-2xl font-bold ${color}`}>
          {value}
        </h2>

      </div>

      <div className="text-3xl text-gray-400">
        {icon}
      </div>

    </div>

  );

}



export default Cards;