import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const fetchRecommendations = async (candidateId) => {
  const response = await axios.get(`http://localhost:5000/api/recommendations/${candidateId}`);
  return response.data.data;
};

export const useRecommendations = (candidateId) => {
  return useQuery({
    queryKey: ['recommendations', candidateId],
    queryFn: () => fetchRecommendations(candidateId),
    enabled: Boolean(candidateId),
    staleTime: 1000 * 60 * 5, 
  });
};