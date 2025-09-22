import React from 'react';
import useCryptoData from '../CryptoData';
import HighlightList from '../HighlightList';
import './index.css'

const HighlightsSection = () => {
  // Fetch trending coins using the dedicated endpoint
   const { data: trendingData, loading: trendingLoading, error: trendingError } = useCryptoData('search/trending');
  
  // Fetch market data for top gainers/losers
  const { data: allCoins, loading: coinsLoading, error: coinsError } = useCryptoData('coins/markets', {
    vs_currency: 'usd',
    order: 'market_cap_desc',
    per_page: 100, // Fetch a larger set to find gainers/losers
    page: 1,
    price_change_percentage: '24h',
  });

    const { data: newCoinsData, loading: newCoinsLoading, error: newCoinsError } = useCryptoData('coins/markets', {
    vs_currency: 'usd',
    order: 'newest',
    per_page: 10,
  });

   const { data: mostViewedData, loading: mostViewedLoading, error: mostViewedError } = useCryptoData('coins/markets', {
    vs_currency: 'usd',
    order: 'viewed',
    per_page: 10,
  });

  

  // Extract relevant data for each highlight list
  const trendingCoins = trendingData?.coins?.map(c => c.item) || [];
  const topGainers = [...allCoins].sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h).slice(0, 5);
  const topLosers = [...allCoins].sort((a, b) => a.price_change_percentage_24h - b.price_change_percentage_24h).slice(0, 5);
  const newCoins = newCoinsData || [];
  const mostViewed = mostViewedData || [];

  // Data for "Incoming Token Unlocks" is not readily available from a public CoinGecko API endpoint.
  // You might need a mock data array for this list.
  const incomingTokenUnlocks = [
    { id: 'bluemove', name: 'BlueMove', price: 0.12, nextUnlock: '0d 11h 53m 13s' },
    // Add more mock data here
  ];

   console.log(incomingTokenUnlocks[0]);
  // console.log(topGainers[0]);
  
    if (trendingLoading || newCoinsLoading || mostViewedLoading) {
    return <div>Loading highlights...</div>;
  }

  if (trendingError || newCoinsError || mostViewedError) {
    return <div>Error loading highlights.</div>;
  }

  if (trendingLoading || coinsLoading) {
    return <div>Loading highlights...</div>;
  }

  if (trendingError || coinsError) {
    return <div>Error loading highlights.</div>;
  }

  return (
    <div className="crypto-highlights">
      <h2>Crypto Highlights</h2>
      <div className="highlights-grid">
        <HighlightList title="Trending Coins" coins={trendingCoins} type="trending" />
        <HighlightList title="Top Gainers" coins={topGainers} type="top-gainers" />
        <HighlightList title="Top Losers" coins={topLosers} type="top-losers" />
        <HighlightList title="New Coins" coins={newCoins} type="new-coins" />
        <HighlightList title="Incoming Token Unlocks" coins={incomingTokenUnlocks} type="token-unlocks" />
        <HighlightList title="Most Viewed" coins={mostViewed} type="most-viewed" />
      </div>
    </div>
  );
};

export default HighlightsSection;