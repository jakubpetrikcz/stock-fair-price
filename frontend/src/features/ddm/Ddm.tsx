import { CurrentPriceTable } from '../dcf/components/CurrentPriceTable';
import { StockTitle } from '../../components/StockTitle/StockTitle';
import { useGetDdmStockQuery, useGetStockQuery } from '../../api/stocksApi';
import { DdmTable } from './components/DdmTable';
import { PricePerShareTable } from './components/PricePerShareTable';
import { DdmDescription } from './components/DdmDescription';
import { LoadingIndicator } from '../../components/LoadingIndicator/LoadingIndicator';
import { ErrorDisplay } from '../../components/ErrorDisplay/ErrorDisplay';

type DdmProps = {
  ticker: string;
};

export const Ddm = ({ ticker }: DdmProps) => {
  const { data: stock, isLoading, isError } = useGetStockQuery(ticker);
  const {
    data: ddmStock,
    isLoading: isDdmLoading,
    isError: isDdmError,
  } = useGetDdmStockQuery(ticker);

  if (isLoading || isDdmLoading) {
    return <LoadingIndicator />;
  }

  if (!stock || isError || isDdmError) {
    return <ErrorDisplay />;
  }

  const years = Object.keys(stock.annual_dividends).map((key) => Number(key));

  const fairPrice = ddmStock?.fair_value ?? stock.dcf_fair_value;

  return (
    <div className='mt-5'>
      <StockTitle title='Dividend Discount Model (DDM)' stockId={stock.id} />
      <DdmDescription />
      <DdmTable
        ticker={ticker}
        years={years}
        dividend_payout={stock.annual_dividends}
        yearly_dividends={stock.yearly_dividends}
        ddm_growth_rate={ddmStock?.growth_rate}
      />
      <PricePerShareTable fairPrice={fairPrice} />
      <CurrentPriceTable ticker={ticker} fairPrice={fairPrice} />
    </div>
  );
};
