import { useState, useCallback, useMemo } from 'react';
import useFetch from './useFetch';
import { getRestaurants, getFeatured } from '@services';

export default function useHomeScreen() {
  const [activeCategory, setActiveCategory] = useState('All');

  const {
    data: restaurants,
    loading: loadingRestaurants,
    error: errorRestaurants,
    refetch,
  } = useFetch(getRestaurants);

  const {
    data: featured,
    loading: loadingFeatured,
  } = useFetch(getFeatured);

  // Filter restaurants by category
  const filteredRestaurants = useMemo(() => {
    if (!restaurants) return [];
    if (activeCategory === 'All') return restaurants;
    return restaurants.filter(r =>
      r.cuisine.toLowerCase().includes(activeCategory.toLowerCase())
    );
  }, [restaurants, activeCategory]);

  const handleCategorySelect = useCallback((cat) => {
    setActiveCategory(cat);
  }, []);

  return {
    featured,
    loadingFeatured,
    restaurants: filteredRestaurants,
    loadingRestaurants,
    errorRestaurants,
    activeCategory,
    handleCategorySelect,
    refetch,
  };
}