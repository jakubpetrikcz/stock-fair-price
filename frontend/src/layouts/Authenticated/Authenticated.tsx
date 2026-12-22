import { Navigate } from 'react-router';
import { HomeTemplate } from '../HomeTemplate/HomeTemplate';
import { useGetProfileQuery } from '../../stores/service/authApi';
import { LoadingIndicator } from '../../components/LoadingIndicator/LoadingIndicator';

export const Authenticated = () => {
  const { data: user, isLoading, isError } = useGetProfileQuery();

  if (isLoading) {
    return <LoadingIndicator />;
  }

  if (!user || isError) {
    return <Navigate to='/login' replace />;
  }

  return <HomeTemplate />;
};
