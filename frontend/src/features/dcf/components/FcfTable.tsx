import { getGrowthRate } from '../utils/getGrowthRate';
import { useUpdateStockDcfPriceMutation } from '../../../api/stocksApi';
import { DEFAULT_DCF_GROWTH_RATE } from '../../../constants';
import { UserGrowthRateInput } from '../../../components/UserGrowthRateInput/UserGrowthRateInput';

type FcfTableProps = {
  ticker: string;
  cashFlows: number[];
  years: number[];
  dcf_growth_rate?: number;
};

export const FcfTable = ({
  ticker,
  cashFlows,
  years,
  dcf_growth_rate,
}: FcfTableProps) => {
  const [updateStockDcfPrice] = useUpdateStockDcfPriceMutation();

  const { growths, averageGrowthRate } = getGrowthRate(cashFlows);

  return (
    <>
      <table className='mt-5 w-full'>
        <tbody>
          <tr>
            <th className='bg-amber-300'>Year</th>
            {years.map((year) => (
              <th key={year} className='bg-blue-200'>
                {year}
              </th>
            ))}
          </tr>
          <tr>
            <th className='bg-amber-300'>Free Cash Flow</th>
            {cashFlows.map((cashFlow, index) => (
              <td key={years[index]}>{cashFlow}</td>
            ))}
          </tr>
          <tr>
            <th className='bg-amber-300'>Growth</th>
            <td>-</td>
            {growths.map((growth, index) => (
              <td key={years[index + 1]}>{growth}%</td>
            ))}
          </tr>
        </tbody>
      </table>
      <div className='flex justify-end'>
        <table className='mt-5'>
          <tbody>
            <tr>
              <th>User-Growth Rate</th>
              <td className='p-0! h-7.25'>
                <UserGrowthRateInput
                  ticker={ticker}
                  updateFn={updateStockDcfPrice}
                  growthRate={dcf_growth_rate || DEFAULT_DCF_GROWTH_RATE}
                />
              </td>
            </tr>
            <tr>
              <th>Average Growth Rate</th>
              <td>{averageGrowthRate}%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};
