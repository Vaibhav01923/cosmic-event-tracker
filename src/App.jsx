import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/Header';
import EventList from './components/EventList';
import EventDetail from './components/EventDetail';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorBoundary from './components/ErrorBoundary';
import { fetchNEOData } from './services/nasaAPI';

function App() {
  const [neos, setNeos] = useState({
    data: [],
    loading: false,
    error: null,
    dateRange: {
      start: new Date().toISOString().split('T')[0],
      end: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    }
  });

  const [filters, setFilters] = useState({
    showHazardousOnly: false,
    sortBy: 'date',
    sortOrder: 'asc'
  });

  const [selectedNeo, setSelectedNeo] = useState(null);

  const loadNEOData = async (startDate, endDate, append = false) => {
    setNeos(prev => ({ ...prev, loading: true, error: null }));
    
    try {
      const data = await fetchNEOData(startDate, endDate);
      setNeos(prev => ({
        ...prev,
        data: append ? [...prev.data, ...data] : data,
        loading: false,
        dateRange: { start: startDate, end: endDate }
      }));
    } catch (error) {
      setNeos(prev => ({
        ...prev,
        loading: false,
        error: error.message
      }));
    }
  };

  useEffect(() => {
    loadNEOData(neos.dateRange.start, neos.dateRange.end);
  }, []);

  const handleLoadMore = async () => {
    const currentEnd = new Date(neos.dateRange.end);
    const newStart = new Date(currentEnd.getTime() + 24 * 60 * 60 * 1000); // Start from next day
    const newEnd = new Date(currentEnd.getTime() + 7 * 24 * 60 * 60 * 1000); // Add 7 more days
    
    setNeos(prev => ({ ...prev, loading: true, error: null }));
    
    try {
      const newData = await fetchNEOData(
        newStart.toISOString().split('T')[0], 
        newEnd.toISOString().split('T')[0]
      );
      
      setNeos(prev => ({
        ...prev,
        data: [...prev.data, ...newData],
        loading: false,
        dateRange: { 
          start: prev.dateRange.start, 
          end: newEnd.toISOString().split('T')[0] 
        }
      }));
    } catch (error) {
      setNeos(prev => ({
        ...prev,
        loading: false,
        error: error.message
      }));
    }
  };

  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Header />
            <main className="container mx-auto px-4 py-8">
              <Routes>
                <Route 
                  path="/" 
                  element={
                    <EventList 
                      neos={neos}
                      filters={filters}
                      setFilters={setFilters}
                      onNeoSelect={setSelectedNeo}
                      onLoadMore={handleLoadMore}
                      onDateRangeChange={(start, end) => loadNEOData(start, end, false)}
                    />
                  } 
                />
                <Route 
                  path="/event/:id" 
                  element={<EventDetail />} 
                />
              </Routes>
              
              {selectedNeo && (
                <EventDetail 
                  neo={selectedNeo} 
                  onClose={() => setSelectedNeo(null)} 
                />
              )}
            </main>
          </div>
        </Router>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;