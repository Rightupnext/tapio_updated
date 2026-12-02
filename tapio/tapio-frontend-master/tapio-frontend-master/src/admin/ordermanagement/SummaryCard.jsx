function SummaryCard({ title, value, icon, gradient }) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-xl transition-all duration-300">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-600 text-sm font-medium mb-1">{title}</p>
          <h2 className="text-2xl font-bold text-gray-800">{value}</h2>
        </div>
        <div
          className={`w-12 h-12 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center text-white text-xl shadow-lg`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}
export default SummaryCard;
