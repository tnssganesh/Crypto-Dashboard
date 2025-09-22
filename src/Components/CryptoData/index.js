import { useState, useEffect } from 'react';
import axios from 'axios';

const useCryptoData = (endpoint, params = {}) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(`https://api.coingecko.com/api/v3/${endpoint}`, { params });
        setData(response.data);
      } catch (err) {
        console.error('API Error:', err);
        setError('Failed to fetch data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [endpoint, JSON.stringify(params)]);

  return { data, loading, error };
};

export default useCryptoData;