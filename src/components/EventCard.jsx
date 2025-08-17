const EventCard = ({ neo, onClick }) => {
  const formatDiameter = (diameter) => {
    return diameter < 1 ? 
      `${(diameter * 1000).toFixed(0)}m` : 
      `${diameter.toFixed(2)}km`;
  };

  const formatVelocity = (velocity) => {
    return `${parseFloat(velocity).toFixed(1)} km/h`;
  };

  return (
    <div 
      onClick={onClick}
      className="card p-6 cursor-pointer hover:scale-105 transform transition-all duration-200 border-l-4 border-l-indigo-500"
    >
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 truncate pr-2">
          {neo.name}
        </h3>
        {neo.is_potentially_hazardous_asteroid && (
          <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full flex-shrink-0">
            ⚠️ Hazardous
          </span>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-center text-sm text-gray-600">
          <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
          <span className="font-medium">Size:</span>
          <span className="ml-2">{formatDiameter(neo.estimated_diameter_km)}</span>
        </div>

        {neo.closest_approach && (
          <>
            <div className="flex items-center text-sm text-gray-600">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
              <span className="font-medium">Distance:</span>
              <span className="ml-2">
                {parseFloat(neo.closest_approach.miss_distance?.kilometers || 0).toLocaleString()} km
              </span>
            </div>

            <div className="flex items-center text-sm text-gray-600">
              <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
              <span className="font-medium">Velocity:</span>
              <span className="ml-2">
                {formatVelocity(neo.closest_approach.relative_velocity?.kilometers_per_hour || 0)}
              </span>
            </div>
          </>
        )}

        <div className="flex items-center text-sm text-gray-600">
          <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
          <span className="font-medium">Approach:</span>
          <span className="ml-2">
            {new Date(neo.approach_date).toLocaleDateString()}
          </span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <span className="text-xs text-indigo-600 font-medium">Click for details →</span>
      </div>
    </div>
  );
};

export default EventCard;