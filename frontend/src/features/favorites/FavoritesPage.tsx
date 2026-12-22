import { ErrorDisplay } from '../../components/ErrorDisplay/ErrorDisplay';
import { LoadingIndicator } from '../../components/LoadingIndicator/LoadingIndicator';
import { useGetFavoritesQuery } from './api/favoritesApi';
import { Favorites } from './components/Favorites';

export const FavoritesPage = () => {
  const {
    data: favoriteStocks,
    isLoading,
    isFetching,
    isError,
  } = useGetFavoritesQuery(undefined, { refetchOnMountOrArgChange: true });

  if (isLoading || isFetching) {
    return <LoadingIndicator />;
  }

  if (!favoriteStocks || isError) {
    return <ErrorDisplay />;
  }

  return (
    <div className='p-9'>
      <h1 className='text-3xl mb-8'>Favorites</h1>
      {favoriteStocks.length > 0 && (
        <Favorites favoriteStocks={favoriteStocks} />
      )}
    </div>
  );
};
