import React from 'react';
import './index.css'


const HighlightItem = ({ coin }) => {
  const priceChange = coin.price_change_percentage_24h?.toFixed(2) || 'N/A';
  const priceChangeClass = priceChange > 0 ? 'positive' : 'negative';

  return (
    <tr>
      <td>
        <img src={coin.thumb || coin.image} alt={coin.name} width="20" height="20" />
        <span>{coin.name}</span>
      </td>
      <td>${coin.current_price?.toFixed(2) || 'N/A'}</td>
      <td className={`price-change ${priceChangeClass}`}>{priceChange}%</td>
    </tr>
  );
};

export default HighlightItem;