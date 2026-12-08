import { FcfTable } from './components/FcfTable';
import { FutureFcfTable } from './components/FutureFcfTable';
import { PricePerShareTable } from './components/PricePerShareTable';
import { roundToMillions } from '../../utils/roundToMillions';
import { useGetDcfStockQuery, useGetStockQuery } from '../../api/stocksApi';
import { CurrentPriceTable } from './components/CurrentPriceTable';
import { StockTitle } from '../../components/StockTitle/StockTitle';
import { DcfDescription } from './components/DcfDescription';
import { LoadingIndicator } from '../../components/LoadingIndicator/LoadingIndicator';
import { ErrorDisplay } from '../../components/ErrorDisplay/ErrorDisplay';

type DcfProps = {
  ticker: string;
};

export const Dcf = ({ ticker }: DcfProps) => {
  const { data: stock, isLoading, isError } = useGetStockQuery(ticker);
  const {
    data: dcfStock,
    isLoading: isDcfLoading,
    isError: isDcfError,
  } = useGetDcfStockQuery(ticker);

  if (isLoading || isDcfLoading) {
    return <LoadingIndicator />;
  }

  if (!stock || isError || isDcfError) {
    return <ErrorDisplay />;
  }

  const cashFlow = stock.free_cash_flow
    .map((item) => ({
      date: item.date,
      cashFlow: roundToMillions(item.value),
    }))
    .reverse();

  const cashFlows = cashFlow.map((cashFlow) => cashFlow.cashFlow);

  const years = cashFlow.map((cashFlow) =>
    new Date(cashFlow.date).getFullYear(),
  );

  const sharesOutstanding = roundToMillions(
    Number(stock.shares_outstanding),
    1,
  );

  const cashEquivalents = roundToMillions(Number(stock.cash_equivalents));
  const totalDebt = roundToMillions(Number(stock.total_debt));

  const futureFcfs = dcfStock?.future_fcfs || stock.dcf_future_fcfs;
  const fairPrice = dcfStock?.fair_value ?? stock.dcf_fair_value;

  return (
    <div className='mt-5'>
      <StockTitle
        title='Discounted Cash Flow Analysis Model (DCF)'
        stockId={stock.id}
      />
      <DcfDescription />
      <FcfTable
        ticker={ticker}
        cashFlows={cashFlows}
        years={years}
        dcf_growth_rate={dcfStock?.growth_rate}
      />
      <FutureFcfTable
        futureFcf={futureFcfs.future}
        pvOfFFCF={futureFcfs.pvOfFFCF}
        lastYear={years[years.length - 1]}
      />
      <PricePerShareTable
        cashEquivalents={cashEquivalents}
        totalDebt={totalDebt}
        pvOfFFCF={futureFcfs.pvOfFFCF}
        sharesOutstanding={sharesOutstanding}
        fairPrice={fairPrice}
      />
      <CurrentPriceTable ticker={ticker} fairPrice={fairPrice} />
    </div>
  );
};
