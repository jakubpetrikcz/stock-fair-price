import { useGetSearchStocksQuery } from '../../api/stocksApi';
import { Autocomplete } from '../Autocomplete/Autocomplete';
import { StockOption } from '../Autocomplete/StockOption';
import { useDispatch, useSelector } from 'react-redux';
import { selectStock } from './stores/stocksSlice';
import type { AppDispatch } from '../../stores/store';
import { selectedStockSelector } from './stores/selectors';
import { LoadingIndicator } from '../LoadingIndicator/LoadingIndicator';
import { ErrorDisplay } from '../ErrorDisplay/ErrorDisplay';

export const StockAutocomplete = () => {
  const dispatch = useDispatch<AppDispatch>();
  const selectedStock = useSelector(selectedStockSelector);

  const { data: stocks, isLoading, isError } = useGetSearchStocksQuery();

  if (isLoading) {
    return <LoadingIndicator />;
  }

  if (!stocks || isError) {
    return <ErrorDisplay />;
  }

  const onSelected = (value: string) => {
    dispatch(selectStock(value));
  };

  return (
    <div className='flex gap-2'>
      <span className='font-bold mt-1.5'>Stock:</span>
      <Autocomplete
        name='tickers'
        renderOptions={(setValue, value, setFocused) => {
          const query = value.trim().toLowerCase();
          return query === selectedStock.toLowerCase()
            ? stocks.map((stock) => (
                <StockOption
                  key={stock.ticker}
                  stock={stock}
                  setSelected={onSelected}
                  setValue={setValue}
                  setFocused={setFocused}
                />
              ))
            : stocks
                .filter((stock) => {
                  const stockSelect =
                    `${stock.ticker} - ${stock.name}`.toLowerCase();
                  return stockSelect.includes(query);
                })
                .map((stock) => (
                  <StockOption
                    key={stock.ticker}
                    stock={stock}
                    setSelected={onSelected}
                    setValue={setValue}
                    setFocused={setFocused}
                  />
                ));
        }}
        onClear={() => dispatch(selectStock(''))}
        selectedValue={selectedStock}
      />
    </div>
  );
};
