"use client";

import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { useAccount } from "wagmi";
import { parseEther, formatEther } from "viem";
import config from "@/lib/config";
import { monadTestnet } from "wagmi/chains";

export function useGameBalance() {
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

  // Add to user balance (admin function)
  const {
    data: addBalanceData,
    writeContract: addBalance,
    isPending: isAddBalancePending,
    error: addBalanceError,
  } = useWriteContract();

  // Subtract from user balance (admin function)
  const {
    data: subtractBalanceData,
    writeContract: subtractBalance,
    isPending: isSubtractBalancePending,
    error: subtractBalanceError,
  } = useWriteContract();

  // Adjust user balance (admin function)
  const {
    data: adjustBalanceData,
    writeContract: adjustBalance,
    isPending: isAdjustBalancePending,
    error: adjustBalanceError,
  } = useWriteContract();

  // Wait for add balance transaction
  const {
    isLoading: isAddBalanceConfirming,
    isSuccess: isAddBalanceSuccess,
    error: addBalanceReceiptError,
  } = useWaitForTransactionReceipt({
    hash: addBalanceData,
  });

  // Wait for subtract balance transaction
  const {
    isLoading: isSubtractBalanceConfirming,
    isSuccess: isSubtractBalanceSuccess,
    error: subtractBalanceReceiptError,
  } = useWaitForTransactionReceipt({
    hash: subtractBalanceData,
  });

  // Wait for adjust balance transaction
  const {
    isLoading: isAdjustBalanceConfirming,
    isSuccess: isAdjustBalanceSuccess,
    error: adjustBalanceReceiptError,
  } = useWaitForTransactionReceipt({
    hash: adjustBalanceData,
  });

  // Add to user balance
  const handleAddBalance = async (userAddress: string, amount: string) => {
    if (!isConnected || !address) {
      throw new Error("Wallet not connected");
    }

    const amountInWei = parseEther(amount);
    
    addBalance({
      address: config.contractAddress as `0x${string}`,
      abi: config.abi,
      functionName: "addToUserBalance",
      args: [userAddress as `0x${string}`, amountInWei],
      chainId: monadTestnet.id,
    });
  };

  // Subtract from user balance
  const handleSubtractBalance = async (userAddress: string, amount: string) => {
    if (!isConnected || !address) {
      throw new Error("Wallet not connected");
    }

    const amountInWei = parseEther(amount);
    
    subtractBalance({
      address: config.contractAddress as `0x${string}`,
      abi: config.abi,
      functionName: "subtractFromUserBalance",
      args: [userAddress as `0x${string}`, amountInWei],
      chainId: monadTestnet.id,
    });
  };

  // Adjust user balance
  const handleAdjustBalance = async (userAddress: string, newBalance: string) => {
    if (!isConnected || !address) {
      throw new Error("Wallet not connected");
    }

    const balanceInWei = parseEther(newBalance);
    
    adjustBalance({
      address: config.contractAddress as `0x${string}`,
      abi: config.abi,
      functionName: "adjustUserBalance",
      args: [userAddress as `0x${string}`, balanceInWei],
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
    isConnected,
    address,

    // Loading states
    isBalanceLoading,
    isAddBalancePending,
    isSubtractBalancePending,
    isAdjustBalancePending,
    isAddBalanceConfirming,
    isSubtractBalanceConfirming,
    isAdjustBalanceConfirming,

    // Success states
    isAddBalanceSuccess,
    isSubtractBalanceSuccess,
    isAdjustBalanceSuccess,

    // Errors
    balanceError,
    addBalanceError,
    subtractBalanceError,
    adjustBalanceError,
    addBalanceReceiptError,
    subtractBalanceReceiptError,
    adjustBalanceReceiptError,

    // Functions
    handleAddBalance,
    handleSubtractBalance,
    handleAdjustBalance,
    refetchBalance,
  };
} 