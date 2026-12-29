import React from 'react';

export default function Dashboard({ account, ktaBalance, staked, pending }) {
  return (
    <div className="w-full max-w-xl bg-white p-6 rounded-2xl shadow-xl mb-6">
      <p className="text-xs text-gray-500 truncate">Account: {account}</p>
      <div className="grid grid-cols-2 gap-4 mt-4">
        {[
          { label: 'KTA Balance', value: ktaBalance },
          { label: 'Staked', value: staked },
          { label: 'Pending Rewards', value: pending },
          { label: 'Reward Rate', value: '10%' },
        ].map((item) => (
          <div key={item.label} className="flex flex-col">
            <span className="text-sm font-medium text-gray-400 uppercase">{item.label}</span>
            <span className="text-2xl font-bold text-gray-800">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}