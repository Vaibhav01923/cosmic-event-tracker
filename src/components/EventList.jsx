import { useState, useMemo } from 'react';
import EventCard from './EventCard';
import Filter from './Filter';
import LoadingSpinner from './LoadingSpinner';
import DateRangePicker from './DateRangePicker';

const EventList = ({ 
  neos, 
  filters, 
  setFilters, 
  onNeoSelect, 
  onLoadMore, 
  onDateRangeChange 
}) => {
  const [showDatePicker, setShowDatePicker] = useState(false);

  const filteredAndSortedNeos = useMemo(() => {
    let filtered = [...neos.data];

    // Apply hazardous filter
    if (filters.showHazardousOnly) {
      filtered = filtered.filter(neo => neo.is_potentially_hazardous_asteroid);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let comparison = 0;
      
      switch (filters.sortBy) {
        case 'date':
          comparison = new Date(a.approach_date) - new Date(b.approach_date);
          break;
        case 'size':
          comparison = a.estimated_diameter_km - b.estimated_diameter_km;
          break;
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        default:
          comparison = 0;
      }

      return filters.sortOrder === 'desc' ? -comparison : comparison;
    });

    return filtered;
  }, [neos.data, filters]);

  // Group NEOs by date
  const groupedNeos = useMemo(() => {
    const groups = {};
    filteredAndSortedNeos.forEach(neo => {
      const date = neo.approach_date;
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(neo);
    });
    return groups;
  }, [filteredAndSortedNeos]);

  if (neos.loading && neos.data.length === 0) {
    return <LoadingSpinner message="Loading cosmic events..." />;
  }

  if (neos.error) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Error Loading Data</h3>
          <p className="text-gray-600 mb-6">{neos.error}</p>
          <button 
            onClick={() => onDateRangeChange(neos.dateRange.start, neos.dateRange.end)}
            className="btn btn-primary w-full"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Controls Section */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <div className="flex-1 w-full lg:w-auto">
          <Filter filters={filters} setFilters={setFilters} />
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={() => setShowDatePicker(!showDatePicker)}
            className="btn btn-secondary whitespace-nowrap"
          >
            📅 Custom Date Range
          </button>
        </div>
      </div>

      {/* Date Range Picker */}
      {showDatePicker && (
        <DateRangePicker 
          currentRange={neos.dateRange}
          onDateRangeChange={onDateRangeChange}
          onClose={() => setShowDatePicker(false)}
        />
      )}

      {/* Events Summary */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Upcoming Near-Earth Objects</h2>
        <p className="text-gray-600">
          Showing <span className="font-semibold text-indigo-600">{filteredAndSortedNeos.length}</span> events 
          from <span className="font-medium">{new Date(neos.dateRange.start).toLocaleDateString()}</span> 
          to <span className="font-medium">{new Date(neos.dateRange.end).toLocaleDateString()}</span>
        </p>
      </div>

      {/* Events List */}
      {Object.keys(groupedNeos).length === 0 ? (
        <div className="bg-white rounded-xl shadow-md p-12 text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No events found</h3>
          <p className="text-gray-600">Try adjusting your filters or date range.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {Object.entries(groupedNeos).map(([date, dateNeos]) => (
            <div key={date} className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 pb-3 border-b border-gray-200">
                {new Date(date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
                <span className="ml-3 text-sm font-normal text-gray-500">
                  ({dateNeos.length} event{dateNeos.length !== 1 ? 's' : ''})
                </span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {dateNeos.map(neo => (
                  <EventCard 
                    key={neo.id} 
                    neo={neo} 
                    onClick={() => onNeoSelect(neo)} 
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Load More Section */}
      <div className="text-center py-8">
        <button 
          onClick={onLoadMore}
          disabled={neos.loading}
          className="btn btn-primary px-8 py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {neos.loading ? (
            <span className="flex items-center gap-2">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              Loading...
            </span>
          ) : (
            'Load More Events'
          )}
        </button>
      </div>
    </div>
  );
};

export default EventList;