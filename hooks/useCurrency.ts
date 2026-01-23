import { useState, useEffect } from 'react';

export const useCurrency = () => {
  const [rate, setRate] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    const fetchRate = async () => {
      try {
        // Fetch from DolarApi (Cripto rate as preferred in the original HTML)
        const response = await fetch('https://dolarapi.com/v1/dolares/cripto');
        const data = await response.json();
        
        // Use 'venta' price, fallback to 'compra'
        const currentRate = data.venta || data.compra;
        
        if (currentRate) {
          setRate(currentRate);
          setLastUpdated(new Date());
        }
      } catch (error) {
        console.error("Error fetching currency rate:", error);
        // Fallback or keep previous rate
      } finally {
        setLoading(false);
      }
    };

    fetchRate();
    
    // Refresh every 60 seconds
    const interval = setInterval(fetchRate, 60000);
    return () => clearInterval(interval);
  }, []);

  const convert = (usdPrice: number) => {
    if (!rate) return null;
    return Math.ceil(usdPrice * rate); // Round up to nearest peso
  };

  const formatARS = (amount: number | null) => {
    if (amount === null) return 'Cargando...';
    return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(amount);
  };

  const formatUSD = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };

  return { rate, loading, lastUpdated, convert, formatARS, formatUSD };
};