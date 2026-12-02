import React from 'react';

// The docs also work offline. Stock symbols stay visible without external issuer logos.
export function StockPairLabel({pair}) { return <span>{pair}</span>; }
export function ChartStockIcon({symbol, x, y}) {
  return <g aria-hidden="true"><circle cx={x+7} cy={y+7} r="7" fill="var(--brand)" />
    <text x={x+7} y={y+10} textAnchor="middle" fontSize="9" fill="var(--surface-card)">{symbol[0]}</text></g>;
}
