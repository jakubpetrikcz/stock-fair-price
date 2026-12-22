import type { AnnualDividend } from '../../../types/stock';
import { getGrowthRate } from '../../dcf/utils/getGrowthRate';
import { useUpdateStockDdmPriceMutation } from '../../../api/stocksApi';
import { DEFAULT_DDM_GROWTH_RATE } from '../../../constants';
import { UserGrowthRateInput } from '../../../components/UserGrowthRateInput/UserGrowthRateInput';

type DdmTableProps = {
  ticker: string;
  years: number[];
  dividend_payout: AnnualDividend;
  yearly_dividends: number[];
  ddm_growth_rate?: number;
};

export const DdmTable = ({
  ticker,
  years,
  dividend_payout,
  yearly_dividends,
  ddm_growth_rate,
}: DdmTableProps) => {
  const [updateStockDdmPrice] = useUpdateStockDdmPriceMutation();

  const { growths, averageGrowthRate } = getGrowthRate(yearly_dividends);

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
            <th className='bg-amber-300'>Dividend Payout</th>
            {years.map((year, index) => (
              <td key={years[index]}>{dividend_payout[year]}</td>
            ))}
          </tr>
          <tr>
            <th className='bg-amber-300'>Yearly Dividends</th>
            {yearly_dividends.map((dividend, index) => (
              <td key={years[index]}>{dividend}</td>
            ))}
          </tr>
          <tr>
            <th className='bg-amber-300'>Growth Rate</th>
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
                  updateFn={updateStockDdmPrice}
                  growthRate={ddm_growth_rate || DEFAULT_DDM_GROWTH_RATE}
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
