import React, { useState } from 'react';
import { ethers } from 'ethers';
import { STAKING_CONTRACT_ADDRESS } from '../utils/contracts.js';
import StakingContractABI from '../abis/StakingContract.json';

export default function ClaimRewards({ onSuccess, pending }) {
  const [status, setStatus] = useState('');

  const handleClaim = async () => {
    try {
      setStatus('⏳ Claiming...');
      await window.ethereum.request({ method: 'eth_requestAccounts' });
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(STAKING_CONTRACT_ADDRESS, StakingContractABI, signer);

      const tx = await contract.claimRewards();
      await tx.wait();

      setStatus('✅ Rewards claimed');
      onSuccess();
    } catch (err) {
      console.error(err);
      setStatus('❌ ' + (err.message || 'Error'));
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow">
      <h2 className="text-2xl font-semibold mb-4 text-gray-700">Claim Rewards</h2>
      <p className="text-gray-600">Pending: <span className="font-bold text-gray-800">{pending}</span> MNA</p>
      <button
        className="mt-4 w-full bg-green-500 text-white font-medium py-2 rounded-lg hover:bg-green-600 transition disabled:opacity-50"
        onClick={handleClaim}
        disabled={pending === '0'}
      >Claim</button>
      {status && <p className="mt-3 text-sm text-gray-600">{status}</p>}
    </div>
  )
}