import { useState, useCallback } from 'react';
import API from '../services/api';
import { toast } from 'react-hot-toast';

const useAxios = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendRequest = useCallback(async (config) => {
    setLoading(true);
    setError(null);
    try {
      // config mein url, method, data, params wagera honge
      const response = await API(config);
      return response.data;
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Something went wrong';
      setError(errMsg);
      toast.error(errMsg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, error, sendRequest };
};

export default useAxios;