const { execFile } = require('node:child_process');
const path = require('node:path');

const PYTHON_BIN = process.env.PYTHON_BIN || 'python3';
const getStockPriceScript = path.join(
  __dirname,
  '..',
  'api',
  'get_stock_price.py',
);

const fetchStockPriceFromApi = async (ticker) => {
  const response = await fetch(
    `${process.env.PRICE_API_URL}?ticker=${encodeURIComponent(ticker)}`,
  );

  const body = await response.text();
  let data;

  try {
    data = JSON.parse(body);
  } catch {
    throw new Error(
      `Price API returned NON-JSON response (${response.status}): ${body}`,
    );
  }

  if (!response.ok) {
    throw new Error(data.error || 'Current stock price is unavailable');
  }

  return data;
};

const fetchStockPriceFromScript = (ticker) =>
  new Promise((resolve, reject) => {
    execFile(
      PYTHON_BIN,
      [getStockPriceScript, ticker],
      { timeout: 10000 },
      (error, stdout, stderr) => {
        if (error) {
          reject(new Error(stderr.trim() || error.message));
          return;
        }

        try {
          resolve(JSON.parse(stdout));
        } catch (parseError) {
          reject(parseError);
        }
      },
    );
  });

const fetchStockPrice = (ticker) => {
  if (process.env.PRICE_API_URL) {
    return fetchStockPriceFromApi(ticker);
  }

  return fetchStockPriceFromScript(ticker);
};

module.exports = fetchStockPrice;
