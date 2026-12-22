import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { useDebounce } from '../../hooks/useDebounce';
import { blockInvalidCharacters } from '../../utils/blockInvalidCharacters';

type UserGrowthRateInputProps = {
  ticker: string;
  updateFn: ({
    ticker,
    userGrowthRate,
  }: {
    ticker: string;
    userGrowthRate: number;
  }) => void;
  growthRate: number;
};

export const UserGrowthRateInput = ({
  ticker,
  updateFn,
  growthRate,
}: UserGrowthRateInputProps) => {
  const growthRateChanged = useRef(false);
  const [userGrowthRate, setUserGrowthRate] = useState<string | number>(
    growthRate,
  );

  const debouncedGrowthRate = useDebounce(userGrowthRate);

  const onUpdateStockDdmPrice = useEffectEvent(
    (debouncedSearch: string | number) => {
      updateFn({
        ticker,
        userGrowthRate: Number(debouncedSearch),
      });
    },
  );

  useEffect(() => {
    if (!growthRateChanged.current) return;

    onUpdateStockDdmPrice(debouncedGrowthRate);
  }, [debouncedGrowthRate]);

  return (
    <input
      name='userGrowthRate'
      type='text'
      value={`${userGrowthRate}%`}
      onChange={(e) => {
        const val = e.target.value.replace('%', '');
        if (!isNaN(Number(val))) {
          growthRateChanged.current = true;
          setUserGrowthRate(val);
        }
      }}
      onKeyDown={blockInvalidCharacters}
      className='w-full h-full border border-yellow-200 p-0 bg-yellow-50 text-center font-bold outline-0'
    />
  );
};
