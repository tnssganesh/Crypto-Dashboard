import React from 'react';
import HighlightItem from '../HighlightItem';
import HighlightNewItem from '../HighlightNewItem';
import './index.css'

const HighlightList = ({ title, coins, type }) => {
  const item=coins[0].data === undefined;
  
  return (
    <div className={`highlight-list ${type}`}>
      <h3>
        {title}
        <a href="#" className="more-link">more </a>
      </h3>
      <table>
        <thead>
          <tr>
            <th>Coin</th>
            <th>Price</th>
            <th>24h</th>
          </tr>
        </thead>
        <tbody>
          {coins.map(coin => (<>
            {item && <HighlightItem key={coin.id} coin={coin} />}
            {item !== true && <HighlightNewItem key={coin.id} coin={coin} />}
          </>))}
        </tbody>
      </table>
    </div>
  );
};

export default HighlightList;