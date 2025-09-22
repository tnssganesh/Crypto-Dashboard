import React, { useState } from 'react';
import useCryptoData from '../CryptoData';
import CoinRow from '../CoinRow';
import './index.css'

const AllCoinsView = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('market_cap_desc');

  const { data: coins, loading, error } = useCryptoData('coins/markets', {
    vs_currency: 'usd',
    order: sortOrder,
    per_page: 50,
    page: currentPage,
    price_change_percentage: '24h,7d',
    sparkline: true,
  });

  const filteredCoins = coins.filter(coin =>
    coin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    coin.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSort = (newSortOrder) => {
    setSortOrder(newSortOrder);
    setCurrentPage(1);
  };

  const handleNextPage = () => {
    setCurrentPage(prevPage => prevPage + 1);
  };

  if (loading) {
    return <div>Loading coins...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="all-coins-view">
      {/* Search Input */}
      <input
        type="text"
        placeholder="Search by name or symbol"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      {/* Main Table */}
      <div className="crypto-table-container">
        <table>
          <thead>
            <tr>
              <th className="rank-column">Rank</th>
              <th className="coin-column">Coin</th>
              <th className="buy-column">Buy</th>
              <th className="price-column">Price</th>
              <th className="change-column">24h</th>
              <th className="change-column">7d</th>
              <th className="volume-column">24h Volume</th>
              <th className="market-cap-column">Market Cap</th>
              <th className="sparkline-column">Last 7 Days</th>
            </tr>
          </thead>
          <tbody>
            {filteredCoins.map(coin => (
              <CoinRow key={coin.id} coin={coin} />
            ))}
          </tbody>
        </table>
      </div>
      {/* ... (load more button) */}
    
      
      <button onClick={handleNextPage}>Load More</button>
    </div>
  );
};

export default AllCoinsView;