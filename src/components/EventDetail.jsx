const EventDetail = ({ neo, onClose }) => {
  if (!neo) return null;

  const formatDiameter = (diameter) => {
    return diameter < 1 ? 
      `${(diameter * 1000).toFixed(0)} meters` : 
      `${diameter.toFixed(2)} kilometers`;
  };

  const formatDistance = (distance) => {
    const km = parseFloat(distance);
    if (km > 1000000) {
      return `${(km / 1000000).toFixed(2)} million km`;
    }
    return `${km.toLocaleString()} km`;
  };

  const formatVelocity = (velocity) => {
    return `${parseFloat(velocity).toFixed(1)} km/h`;
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content max-w-2xl" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{neo.name}</h2>
            {neo.is_potentially_hazardous_asteroid && (
              <span className="bg-red-100 text-red-800 text-sm font-medium px-3 py-1 rounded-full">
                ⚠️ Potentially Hazardous Asteroid
              </span>
            )}
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
          >
            ×
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Basic Information */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Basic Information</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">NASA JPL ID:</span>
                <span className="font-medium">{neo.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Approach Date:</span>
                <span className="font-medium">
                  {new Date(neo.approach_date).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Absolute Magnitude:</span>
                <span className="font-medium">{neo.absolute_magnitude_h}</span>
              </div>
            </div>
          </div>

          {/* Size Information */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Size Estimates</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Average Diameter:</span>
                <span className="font-medium">{formatDiameter(neo.estimated_diameter_km)}</span>
              </div>
              {neo.estimated_diameter?.kilometers && (
                <>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Min Diameter:</span>
                    <span className="font-medium">
                      {formatDiameter(neo.estimated_diameter.kilometers.estimated_diameter_min)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Max Diameter:</span>
                    <span className="font-medium">
                      {formatDiameter(neo.estimated_diameter.kilometers.estimated_diameter_max)}
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Close Approach Data */}
        {neo.closest_approach && (
          <div className="bg-blue-50 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-gray-900 mb-3">Close Approach Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Miss Distance:</span>
                  <span className="font-medium">
                    {neo.closest_approach.miss_distance?.kilometers && 
                     formatDistance(neo.closest_approach.miss_distance.kilometers)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Relative Velocity:</span>
                  <span className="font-medium">
                    {neo.closest_approach.relative_velocity?.kilometers_per_hour && 
                     formatVelocity(neo.closest_approach.relative_velocity.kilometers_per_hour)}
                  </span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Orbiting Body:</span>
                  <span className="font-medium">{neo.closest_approach.orbiting_body || 'Earth'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Approach Time:</span>
                  <span className="font-medium">
                    {neo.closest_approach.close_approach_date_full ? 
                     new Date(neo.closest_approach.close_approach_date_full).toLocaleString() :
                     'Not specified'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          {neo.nasa_jpl_url && (
            <a 
              href={neo.nasa_jpl_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary flex-1 text-center"
            >
              View on NASA JPL →
            </a>
          )}
          <button 
            onClick={onClose}
            className="btn btn-secondary"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;