"use client";

import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { useAccount } from "wagmi";
import { parseEther, formatEther } from "viem";
import config from "@/lib/config";
import { monadTestnet } from "wagmi/chains";

export function useCasinoContract() {
  const { address, isConnected } = useAccount();

  // Read user balance
  const {
    data: userBalance,
    isLoading: isBalanceLoading,
    error: balanceError,
    refetch: refetchBalance,
  } = useReadContract({
    address: config.contractAddress as `0x${string}`,
    abi: config.abi,
    functionName: "getMyBalance",
    chainId: monadTestnet.id,
  });

  // Read contract balance
  const {
    data: contractBalance,
    isLoading: isContractBalanceLoading,
    error: contractBalanceError,
  } = useReadContract({
    address: config.contractAddress as `0x${string}`,
    abi: config.abi,
    functionName: "getContractBalance",
    chainId: monadTestnet.id,
  });

  // Deposit function
  const {
    data: depositData,
    writeContract: deposit,
    isPending: isDepositPending,
    error: depositError,
  } = useWriteContract();

  // Withdraw function
  const {
    data: withdrawData,
    writeContract: withdraw,
    isPending: isWithdrawPending,
    error: withdrawError,
  } = useWriteContract();

  // Wait for deposit transaction
  const {
    isLoading: isDepositConfirming,
    isSuccess: isDepositSuccess,
    error: depositReceiptError,
  } = useWaitForTransactionReceipt({
    hash: depositData,
  });

  // Wait for withdraw transaction
  const {
    isLoading: isWithdrawConfirming,
    isSuccess: isWithdrawSuccess,
    error: withdrawReceiptError,
  } = useWaitForTransactionReceipt({
    hash: withdrawData,
  });

  // Deposit function
  const handleDeposit = async (amount: string) => {
    if (!isConnected || !address) {
      throw new Error("Wallet not connected");
    }

    const amountInWei = parseEther(amount);
    
    deposit({
      address: config.contractAddress as `0x${string}`,
      abi: config.abi,
      functionName: "deposit",
      value: amountInWei,
      chainId: monadTestnet.id,
    });
  };

  // Withdraw function
  const handleWithdraw = async (amount: string) => {
    if (!isConnected || !address) {
      throw new Error("Wallet not connected");
    }

    const amountInWei = parseEther(amount);
    
    withdraw({
      address: config.contractAddress as `0x${string}`,
      abi: config.abi,
      functionName: "withdraw",
      args: [amountInWei],
      chainId: monadTestnet.id,
    });
  };

  // Format balance for display
  const formatBalance = (balance: unknown) => {
    if (!balance || typeof balance !== 'bigint') return "0";
    return formatEther(balance);
  };

  return {
    // State
    userBalance: formatBalance(userBalance),
    contractBalance: formatBalance(contractBalance),
    isConnected,
    address,

    // Loading states
    isBalanceLoading,
    isContractBalanceLoading,
    isDepositPending,
    isWithdrawPending,
    isDepositConfirming,
    isWithdrawConfirming,

    // Success states
    isDepositSuccess,
    isWithdrawSuccess,

    // Errors
    balanceError,
    contractBalanceError,
    depositError,
    withdrawError,
    depositReceiptError,
    withdrawReceiptError,

    // Functions
    handleDeposit,
    handleWithdraw,
    refetchBalance,
  };
} 