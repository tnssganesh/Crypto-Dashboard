import React from 'react';

const HighlightNewItem = ({ coin }) => {
  // Use optional chaining (?) to safely access nested properties, as the structure for trending coins is different.
  const price = coin.data?.price?.toFixed(2);
  const priceChange = coin.data?.price_change_percentage_24h?.usd?.toFixed(2);
  const priceChangeClass = priceChange > 0 ? 'positive' : 'negative';

  return (
    <tr>
      <td>
        <img src={coin.thumb || coin.small} alt={coin.name} width="20" height="20" />
        <span>{coin.name}</span>
      </td>
      <td>${price || 'N/A'}</td>
      <td className={`price-change ${priceChangeClass}`}>
        {priceChange !== 'N/A' ? `${priceChange}%` : 'N/A'}
      </td>
    </tr>
  );
};

export default HighlightNewItem;