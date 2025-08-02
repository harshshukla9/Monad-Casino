"use client";
import React, { createContext, useContext, ReactNode, useState } from "react";
import { useAccount, useWriteContract, useReadContract, useWaitForTransactionReceipt, useBalance } from "wagmi";
import { parseEther, formatEther } from "viem";
import config from "@/lib/config";
import { monadTestnet } from "wagmi/chains";

const CasinoContext = createContext<any>(undefined);

export function CasinoProvider({ children }: { children: ReactNode }) {
  const { address, isConnected } = useAccount();
  const [userAddress, setUserAddress] = useState<string>();

  // Read user's native MON balance from wallet
  const {
    data: userBalance,
    isLoading: isBalanceLoading,
    refetch: refetchBalance,
  } = useBalance({
    address: address,
    chainId: monadTestnet.id,
  });

  // Read contract balance
  const {
    data: contractBalance,
    isLoading: isContractBalanceLoading,
  } = useReadContract({
    address: config.contractAddress as `0x${string}`,
    abi: config.abi,
    functionName: "getContractBalance",
    chainId: monadTestnet.id,
  });

  // Deposit transaction
  const {
    data: depositData,
    writeContract: deposit,
    isPending: isDepositPending,
  } = useWriteContract();

  // Withdraw transaction
  const {
    data: withdrawData,
    writeContract: withdraw,
    isPending: isWithdrawPending,
  } = useWriteContract();

  // Wait for deposit transaction
  const {
    isLoading: isDepositConfirming,
    isSuccess: isDepositSuccess,
  } = useWaitForTransactionReceipt({
    hash: depositData,
  });

  // Wait for withdraw transaction
  const {
    isLoading: isWithdrawConfirming,
    isSuccess: isWithdrawSuccess,
  } = useWaitForTransactionReceipt({
    hash: withdrawData,
  });

  React.useEffect(() => {
    if (isConnected && address) {
      setUserAddress(address);
    } else {
      setUserAddress(undefined);
    }
  }, [address, isConnected]);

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
  const formatBalance = (balance: any) => {
    if (!balance || !balance.value) return "0";
    return formatEther(balance.value);
  };

  const value = {
    userAddress,
    isConnected,
    userBalance: formatBalance(userBalance),
    contractBalance: formatBalance(contractBalance),
    isBalanceLoading,
    isContractBalanceLoading,
    isDepositPending,
    isWithdrawPending,
    isDepositConfirming,
    isWithdrawConfirming,
    isDepositSuccess,
    isWithdrawSuccess,
    handleDeposit,
    handleWithdraw,
    refetchBalance,
  };

  return (
    <CasinoContext.Provider value={value}>
      {children}
    </CasinoContext.Provider>
  );
}

export function useCasino() {
  const context = useContext(CasinoContext);
  if (context === undefined) {
    throw new Error("useCasino must be used within CasinoProvider");
  }
  return context;
} 