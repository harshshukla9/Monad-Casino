'use client'

import { useState } from 'react'
import { useCasino } from '@/app/contexts/CasinoContext'
import { Button } from '@/components/button'
import { Card } from '@/components/card'

export function WalletActions() {
  const {
    userAddress,
    isConnected,
    userBalance,
    contractBalance,
    isBalanceLoading,
    isDepositPending,
    isWithdrawPending,
    isDepositSuccess,
    isWithdrawSuccess,
    handleDeposit,
    handleWithdraw,
    refetchBalance,
  } = useCasino()

  const [depositAmount, setDepositAmount] = useState('')
  const [withdrawAmount, setWithdrawAmount] = useState('')
  const [error, setError] = useState('')

  const handleDepositClick = async () => {
    if (!depositAmount || parseFloat(depositAmount) <= 0) {
      setError('Please enter a valid amount')
      return
    }

    try {
      setError('')
      await handleDeposit(depositAmount)
      setDepositAmount('')
    } catch (err: any) {
      setError(err.message || 'Deposit failed')
    }
  }

  const handleWithdrawClick = async () => {
    if (!withdrawAmount || parseFloat(withdrawAmount) <= 0) {
      setError('Please enter a valid amount')
      return
    }

    try {
      setError('')
      await handleWithdraw(withdrawAmount)
      setWithdrawAmount('')
    } catch (err: any) {
      setError(err.message || 'Withdraw failed')
    }
  }

  if (!isConnected) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">💰 Casino Wallet</h3>
        <p className="text-gray-600">Please connect your wallet to manage your casino balance.</p>
      </Card>
    )
  }

  return (
    <Card className="p-3">
      <h3 className="text-sm font-semibold mb-3">💰 Wallet</h3>
      
      <div className="space-y-3">
        {/* Balance Display */}
        <div className="bg-purple-500 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] p-3">
          <div className="flex justify-between items-center">
            <span className="font-black text-black text-xs">BALANCE:</span>
            <span className="font-black text-black text-xs">
              {isBalanceLoading ? '...' : `${userBalance} MON`}
            </span>
          </div>
          <div className="flex justify-between items-center mt-1">
            <span className="font-black text-black text-xs">CONTRACT:</span>
            <span className="font-black text-black text-xs">
              {contractBalance} MON
            </span>
          </div>
        </div>

        {/* Deposit Section */}
        <div className="bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] p-3">
          <h4 className="font-black text-black mb-2 text-sm">💸 Withdraw</h4>
          <div className="flex gap-2 mb-2">
            <input
              type="number"
              value={depositAmount}
              onChange={(e) => setDepositAmount(e.target.value)}
              placeholder="MON amount"
              className="flex-1 border-2 border-black px-2 py-1 font-mono text-black text-xs"
              min="0"
              step="0.001"
            />
            <Button
              onClick={handleDepositClick}
              disabled={isDepositPending || isDepositSuccess}
              className="bg-green-500 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all duration-100 font-black text-black text-xs px-2 py-1"
            >
              {isDepositPending ? '...' : isDepositSuccess ? '✓' : 'WITHDRAW'}
            </Button>
          </div>
        </div>

        {/* Withdraw Section */}
        <div className="bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] p-3">
          <h4 className="font-black text-black mb-2 text-sm">💸 DEPOSIT</h4>
          <div className="flex gap-2 mb-2">
            <input
              type="number"
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(e.target.value)}
              placeholder="MON amount"
              className="flex-1 border-2 border-black px-2 py-1 font-mono text-black text-xs"
              min="0"
              step="0.001"
            />
            <Button
              onClick={handleWithdrawClick}
              disabled={isWithdrawPending || isWithdrawSuccess}
              className="bg-red-500 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all duration-100 font-black text-black text-xs px-2 py-1"
            >
              {isWithdrawPending ? '...' : isWithdrawSuccess ? '✓' : 'Deposit'}
            </Button>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-500 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] p-3">
            <p className="font-black text-white text-center">⚠️ {error}</p>
          </div>
        )}

        {/* Success Messages */}
        {isDepositSuccess && (
          <div className="bg-green-500 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] p-3">
            <p className="font-black text-black text-center">✅ Withdraw SUCCESSFUL!</p>
          </div>
        )}

        {isWithdrawSuccess && (
          <div className="bg-green-500 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] p-3">
            <p className="font-black text-black text-center">✅ Deposit SUCCESSFUL!</p>
          </div>
        )}

        {/* Refresh Button */}
        <Button
          onClick={refetchBalance}
          className="w-full bg-purple-500 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all duration-100 font-black text-black"
        >
          🔄 REFRESH BALANCE
        </Button>

        {/* Wallet Address */}
        <div className="bg-gray-100 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] p-3">
          <p className="font-mono text-xs text-black break-all">
            <span className="font-black">WALLET:</span> {userAddress}
          </p>
        </div>
      </div>
    </Card>
  )
}
