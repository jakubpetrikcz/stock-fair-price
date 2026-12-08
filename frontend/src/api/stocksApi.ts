import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_URL } from '../api';
import { STOCK_DCF, STOCK_DDM } from '../constants';
import type {
  DcfStock,
  DdmStock,
  Stock,
  StockPrice,
  UpdateStockDcfPriceResponse,
  UpdateStockDdmPriceResponse,
  UpdateStockPriceRequest,
} from '../types/stock';

export const stocksApi = createApi({
  reducerPath: 'stocksApi',
  tagTypes: [STOCK_DCF, STOCK_DDM],
  baseQuery: fetchBaseQuery({ baseUrl: API_URL, credentials: 'include' }),
  endpoints: (builder) => ({
    getSearchStocks: builder.query<Stock[], void>({
      query: () => '/stocks/search',
    }),
    getStock: builder.query<Stock, string>({
      query: (ticker) => `/stocks/${ticker}`,
    }),
    getDcfStock: builder.query<DcfStock, string>({
      query: (ticker) => `/stocks/${ticker}/dcf`,
      providesTags: [STOCK_DCF],
    }),
    getDdmStock: builder.query<DdmStock, string>({
      query: (ticker) => `/stocks/${ticker}/ddm`,
      providesTags: [STOCK_DDM],
    }),
    getStockPrice: builder.query<StockPrice, string>({
      query: (ticker) => `/stocks/${ticker}/price`,
    }),
    updateStockDcfPrice: builder.mutation<
      UpdateStockDcfPriceResponse,
      UpdateStockPriceRequest
    >({
      query: ({ ticker, userGrowthRate }) => ({
        url: `/stocks/${ticker}/dcf`,
        method: 'PUT',
        body: { userGrowthRate },
      }),
      invalidatesTags: [STOCK_DCF],
    }),
    updateStockDdmPrice: builder.mutation<
      UpdateStockDdmPriceResponse,
      UpdateStockPriceRequest
    >({
      query: ({ ticker, userGrowthRate }) => ({
        url: `/stocks/${ticker}/ddm`,
        method: 'PUT',
        body: { userGrowthRate },
      }),
      invalidatesTags: [STOCK_DDM],
    }),
  }),
});

export const {
  useGetSearchStocksQuery,
  useGetStockQuery,
  useGetDcfStockQuery,
  useGetDdmStockQuery,
  useGetStockPriceQuery,
  useUpdateStockDcfPriceMutation,
  useUpdateStockDdmPriceMutation,
} = stocksApi;
