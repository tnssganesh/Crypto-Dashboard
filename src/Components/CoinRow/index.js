import React from 'react';
import { Sparklines, SparklinesLine } from 'react-sparklines'; // You'll need to install a library like react-sparklines
import './index.css'

const CoinRow = ({ coin }) => {
  const priceChange24h = coin.price_change_percentage_24h?.toFixed(2);
  const priceChangeColor = priceChange24h > 0 ? 'price-change-positive' : 'price-change-negative';

  return (
    <tr>
      <td className="rank-column">{coin.market_cap_rank}</td>
      <td className="coin-column">
        <img src={coin.image} alt={coin.name} width="20" height="20" />
        <span>{coin.name} ({coin.symbol.toUpperCase()})</span>
      </td>
      <td className="buy-column">
        <button className="buy-button">Buy</button>
      </td>
      <td className="price-column">${coin.current_price.toLocaleString()}</td>
      <td className="change-column">{coin.price_change_percentage_24h?.toFixed(2)}%</td>
      <td className="change-column">{/* 7d change data */}</td>
      <td className="volume-column">${coin.total_volume.toLocaleString()}</td>
      <td className="market-cap-column">${coin.market_cap.toLocaleString()}</td>
      <td className="sparkline-column">
        {/* Sparkline chart component here */}
      </td>
    </tr>
  );
};

export default CoinRow;