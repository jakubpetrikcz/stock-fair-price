const { Router } = require('express');
const pool = require('../config/dbConfig.js');
const protect = require('../middleware/auth.js');
const roundToMillions = require('../utils/roundToMillions.js');
const getFutureFcfs = require('../utils/getFutureFcfs.js');
const calculateDcfFairPrice = require('../utils/calculateDcfFairPrice.js');
const fetchStockPrice = require('../utils/fetchStockPrice.js');

const router = Router();

router.get('/', async (req, res) => {
  try {
    const getStocks = await pool.query(
      'SELECT * FROM sec_companies ORDER BY ID',
    );
    res.json(getStocks.rows);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
});

router.get('/search', async (req, res) => {
  try {
    const getStocks = await pool.query(
      'SELECT id, ticker, name FROM sec_companies ORDER BY ID',
    );
    res.json(getStocks.rows);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server Error');
  }
});

router.get('/:ticker', async (req, res) => {
  try {
    const { ticker } = req.params;
    const getStock = await pool.query(
      'SELECT * FROM sec_companies WHERE ticker = $1',
      [ticker],
    );
    res.json(getStock.rows[0]);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Current ticker is unavailable');
  }
});

router.get('/:ticker/price', async (req, res) => {
  try {
    const { ticker } = req.params;

    if (!/^[A-Z0-9.-]{1,15}$/.test(ticker)) {
      return res.status(400).json({ error: 'Invalid ticker symbol' });
    }

    const price = await fetchStockPrice(ticker);

    res.json(price);
  } catch (error) {
    console.error(error.message);
    res.status(503).json({ error: 'Current stock price is unavailable' });
  }
});

router.get('/:ticker/dcf', protect, async (req, res) => {
  try {
    const userId = req.user.id;
    const { ticker } = req.params;

    const getDcfStock = await pool.query(
      `SELECT
        fair_value,
        growth_rate,
        future_fcfs
      FROM user_dcf_valuations
      WHERE user_id = $1
      AND company_id = (
        SELECT id
        FROM sec_companies
        WHERE ticker = $2
      )`,
      [userId, ticker],
    );
    res.json(getDcfStock.rows[0]);
  } catch (error) {
    console.error(error.message);
    res.status(503).json({ error: 'Current stock is unavailable' });
  }
});

router.put('/:ticker/dcf', protect, async (req, res) => {
  try {
    const userId = req.user.id;
    const { ticker } = req.params;
    const { userGrowthRate } = req.body;

    const getStock = await pool.query(
      'SELECT * FROM sec_companies WHERE ticker = $1',
      [ticker],
    );
    const stock = getStock.rows[0];

    const freeCashFlows = stock['free_cash_flow'];
    const cashEquivalents = roundToMillions(Number(stock['cash_equivalents']));
    const totalDebt = roundToMillions(Number(stock['total_debt']));
    const sharesOutstanding = roundToMillions(
      Number(stock['shares_outstanding']),
      1,
    );

    const cashFlow = freeCashFlows
      .map((item) => ({
        cashFlow: roundToMillions(item.value),
      }))
      .reverse();

    const cashFlows = cashFlow.map((cashFlow) => cashFlow.cashFlow);

    const futureFcfs = getFutureFcfs(cashFlows, userGrowthRate);

    const fairPrice = calculateDcfFairPrice(
      cashEquivalents,
      totalDebt,
      sharesOutstanding,
      futureFcfs,
    );

    await pool.query(
      `INSERT INTO user_dcf_valuations (user_id, company_id, growth_rate, fair_value, future_fcfs) 
       VALUES ($1, $2, $3, $4, $5) 
       ON CONFLICT (user_id, company_id) DO UPDATE SET
          growth_rate = EXCLUDED.growth_rate,
          fair_value = EXCLUDED.fair_value,
          future_fcfs = EXCLUDED.future_fcfs
       RETURNING *`,
      [userId, stock.id, userGrowthRate, fairPrice, futureFcfs],
    );

    res.json({ futureFcfs, fairPrice });
  } catch (error) {
    console.error(error.message);
    res.status(503).json({ error: 'DCF price is unavailable' });
  }
});

router.get('/:ticker/ddm', protect, async (req, res) => {
  try {
    const userId = req.user.id;
    const { ticker } = req.params;

    const getDdmStock = await pool.query(
      `SELECT
        fair_value,
        growth_rate
      FROM user_ddm_valuations
      WHERE user_id = $1
      AND company_id = (
        SELECT id
        FROM sec_companies
        WHERE ticker = $2
      )`,
      [userId, ticker],
    );
    res.json(getDdmStock.rows[0]);
  } catch (error) {
    console.error(error.message);
    res.status(503).json({ error: 'Current stock is unavailable' });
  }
});

router.put('/:ticker/ddm', protect, async (req, res) => {
  try {
    const userId = req.user.id;
    const { ticker } = req.params;
    const { userGrowthRate } = req.body;

    const getStock = await pool.query(
      'SELECT * FROM sec_companies WHERE ticker = $1',
      [ticker],
    );
    const stock = getStock.rows[0];

    const yearlyDividends = stock.yearly_dividends;

    const USER_DISCOUNT_RATE = 0.085;

    const fairPrice = Number(
      (
        (yearlyDividends[yearlyDividends.length - 1] *
          (1 + userGrowthRate / 100)) /
        (USER_DISCOUNT_RATE - userGrowthRate / 100)
      ).toFixed(2),
    );

    await pool.query(
      `INSERT INTO user_ddm_valuations (user_id, company_id, growth_rate, fair_value)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (user_id, company_id) DO UPDATE SET
          growth_rate = EXCLUDED.growth_rate,
          fair_value = EXCLUDED.fair_value
       RETURNING *`,
      [userId, stock.id, userGrowthRate, fairPrice],
    );

    res.json({ fairPrice });
  } catch (error) {
    console.error(error.message);
    res.status(503).json({ error: 'DDM price is unavailable' });
  }
});

module.exports = router;
