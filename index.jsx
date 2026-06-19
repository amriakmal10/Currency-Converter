const { useState, useMemo } = React;

const EXCHANGE_RATES = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.78,
  JPY: 156.7
};

export function CurrencyConverter() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('EUR');

  const convertedFromBase = useMemo(() => {
    return amount / EXCHANGE_RATES[from];
  }, [amount, from]);

  const result = (convertedFromBase * EXCHANGE_RATES[to]).toFixed(2);

  return (
    <div className="converter-card">
      <h2>Currency Converter</h2>
      <p className="subtitle">{from} to {to} Conversion</p>
      
      <input 
        type="number" 
        value={amount} 
        onChange={(e) => setAmount(Number(e.target.value))} 
      />

      <label>Start Currency:</label>
      <select value={from} onChange={(e) => setFrom(e.target.value)}>
        {Object.keys(EXCHANGE_RATES).map(cur => <option key={cur} value={cur}>{cur}</option>)}
      </select>

      <label>Target Currency:</label>
      <select value={to} onChange={(e) => setTo(e.target.value)}>
        {Object.keys(EXCHANGE_RATES).map(cur => <option key={cur} value={cur}>{cur}</option>)}
      </select>

      <div className="result">
        Converted Amount: {result} {to}
      </div>
    </div>
  );
}