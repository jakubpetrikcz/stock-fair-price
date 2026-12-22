import { Navigate, Outlet } from 'react-router';
import { useGetProfileQuery } from '../../stores/service/authApi';
import { LoadingIndicator } from '../../components/LoadingIndicator/LoadingIndicator';

export const Unauthenticated = () => {
  const { data: user, isLoading, isError } = useGetProfileQuery();

  if (isLoading) {
    return <LoadingIndicator />;
  }

  if (!user || isError) {
    return <Outlet />;
  }

  return <Navigate to='/' replace />;
};
