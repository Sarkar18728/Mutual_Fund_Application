import { isNetworkConnected, showNoInternetToast } from '../utils/helper';
import { useCallback, useEffect, useMemo, useState } from 'react';
import axiosInstance from '../api/axiosInstance';
import { API_ENDPOINTS } from '../api/endpoints';
import _ from 'lodash';

interface Scheme {
  schemeCode: number;
  schemeName: string;
  isinGrowth: string | null;
  isinDivReinvestment: string | null;
}

interface NavHistory {
  date: string;
  nav: string;
}

export default function useScheme() {
  const [loading, setLoading] = useState(false);
  const [schemeListData, setSchemeListData] = useState<Scheme[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [schemeName, setSchemeName] = useState<string>('');
  const [navHistory, setNavHistory] = useState<NavHistory[]>([]);

  const [searchText, setSearchText] = useState('');
  const [debouncedSearchText, setDebouncedSearchText] = useState('');
  const [filteredData, setFilteredData] = useState<Scheme[]>([]);
  const [isFiltering, setIsFiltering] = useState(false);

  const fetchSchemeList = useCallback(async () => {
    setError(null);

    const connected = await isNetworkConnected();
    if (!connected) {
      showNoInternetToast();
      setError('Please check your connection and try again.');
      return;
    }
    try {
      setLoading(true);
      const response = await axiosInstance.get(API_ENDPOINTS.SCHEMALIST);

      if (response.status === 200) {
        setSchemeListData(response.data);
        setFilteredData(response.data);
      }
    } catch (error: any) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchSchemeDetails = useCallback(
    async (scheme_code: number | string) => {
      setError(null);

      const connected = await isNetworkConnected();
      if (!connected) {
        showNoInternetToast();
        setError('Please check your connection and try again.');
        return;
      }
      try {
        setLoading(true);
        const response = await axiosInstance({
          method: 'GET',
          url: `${API_ENDPOINTS.SCHEMALIST}/${scheme_code}`,
        });

        if (response.status === 200) {
          setSchemeName(response?.data?.meta?.scheme_name);
          setNavHistory(response.data.data);
        }
      } catch (error: any) {
        setError('Something went wrong. Please try again.');
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const debouncedSetSearch = useMemo(
    () => _.debounce((text: string) => setDebouncedSearchText(text), 300),
    [],
  );

  useEffect(() => {
    return () => debouncedSetSearch.cancel();
  }, [debouncedSetSearch]);

  const handleSearch = useCallback(
    (text: string) => {
      setSearchText(text);
      setIsFiltering(true);
      debouncedSetSearch(text);
    },
    [debouncedSetSearch],
  );

  useEffect(() => {
    if (!debouncedSearchText) {
      setFilteredData(schemeListData);
      setIsFiltering(false);
      return;
    }

    setIsFiltering(true);

    const timeoutId = setTimeout(() => {
      const q = debouncedSearchText.toLowerCase();
      const result = schemeListData.filter(item =>
        item.schemeName.toLowerCase().includes(q),
      );
      setFilteredData(result);
      setIsFiltering(false);
    }, 0);

    return () => clearTimeout(timeoutId);
  }, [debouncedSearchText, schemeListData]);

  const onClear = useCallback(() => {
    debouncedSetSearch.cancel();
    setSearchText('');
    setDebouncedSearchText('');
    setFilteredData(schemeListData);
    setIsFiltering(false);
  }, [debouncedSetSearch, schemeListData]);

  return {
    fetchSchemeList,
    fetchSchemeDetails,
    loading,
    schemeListData,
    schemeName,
    navHistory,
    error,
    handleSearch,
    filteredData,
    isFiltering,
    onClear,
    searchText,
  };
}
