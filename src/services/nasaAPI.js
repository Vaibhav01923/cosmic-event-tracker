import axios from 'axios';

const NASA_BASE_URL = 'https://api.nasa.gov/neo/rest/v1';
const API_KEY = import.meta.env.VITE_NASA_API_KEY || 'DEMO_KEY';

export const fetchNEOData = async (startDate, endDate) => {
  try {
    const response = await axios.get(`${NASA_BASE_URL}/feed`, {
      params: {
        start_date: startDate,
        end_date: endDate,
        api_key: API_KEY
      }
    });

    // Transform the data into a more usable format
    const nearEarthObjects = response.data.near_earth_objects;
    const neoList = [];

    Object.keys(nearEarthObjects).forEach(date => {
      nearEarthObjects[date].forEach(neo => {
        neoList.push({
          ...neo,
          approach_date: date,
          closest_approach: neo.close_approach_data[0] || {},
          estimated_diameter_km: neo.estimated_diameter?.kilometers ? 
            (neo.estimated_diameter.kilometers.estimated_diameter_min + 
             neo.estimated_diameter.kilometers.estimated_diameter_max) / 2 : 0
        });
      });
    });

    // Sort by approach date
    neoList.sort((a, b) => new Date(a.approach_date) - new Date(b.approach_date));

    return neoList;
  } catch (error) {
    throw new Error('Failed to fetch cosmic event data. Please try again later.');
  }
};

export const fetchNEODetails = async (neoId) => {
  try {
    const response = await axios.get(`${NASA_BASE_URL}/neo/${neoId}`, {
      params: {
        api_key: API_KEY
      }
    });
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch detailed information.');
  }
};