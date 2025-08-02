'use client'

import { FarcasterActions } from '@/components/Home/FarcasterActions'
import { User } from '@/components/Home/User'
import { WalletActions } from '@/components/Home/WalletActions'
import { NotificationActions } from './NotificationActions'
import { Dialog, DialogContent, DialogTrigger } from '@/components/dialog'
import RetroCoinFlipGame from '@/components/ui/games/retro_coinflip_game'
import RetroMinesGame from '@/components/ui/games/retro_mines_game'
import RetroDiceGame from '@/components/ui/games/retro_dice_game'
import { CasinoProvider, useCasino } from '@/app/contexts/CasinoContext'
import { useAccount, useConnect } from 'wagmi'

function CasinoContent() {
  const { userBalance, isBalanceLoading } = useCasino()
  const { isConnected, address } = useAccount()
  const { connect, connectors } = useConnect()
  
  return (
    <div className="min-h-screen bg-white font-mono max-w-md mx-auto">
      {/* Wallet Connection Section - Only show if not connected */}
      {!isConnected && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 w-full max-w-sm">
            <div className="text-center space-y-4">
              <div className="w-12 h-12 bg-purple-500 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] mx-auto flex items-center justify-center">
                <span className="text-2xl">🎰</span>
              </div>
              <h2 className="text-xl font-black text-black tracking-wider">
                RETRO CASINO
              </h2>
              <p className="text-xs font-black text-black">
                CONNECT WALLET TO PLAY!
              </p>
              <button
                type="button"
                onClick={() => connect({ connector: connectors[0] })}
                className="w-full h-10 bg-purple-500 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all duration-100 font-black text-black text-sm tracking-wider"
              >
                🔗 CONNECT WALLET
              </button>
            </div>
          </div>
        </div>
      )}
    {/* Retro Header */}
    <header className="border-b-4 border-black bg-purple-500 shadow-[0px_4px_0px_0px_rgba(0,0,0,1)]">
      <div className="px-3 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rounded-none flex items-center justify-center">
            <span className="text-black font-black text-sm">🎰</span>
          </div>
          <div>
            <h1 className="text-sm font-black text-black tracking-wider">
              RETRO CASINO
            </h1>
            <p className="text-xs font-black text-black opacity-80">PLAY & WIN</p>
          </div>
        </div>
        <div className="bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] px-2 py-1">
          <span className="font-black text-black text-xs">
            💰 {isBalanceLoading ? '...' : `${userBalance} MON`}
          </span>
        </div>
      </div>
    </header>

    {/* Main Content */}
    <main className="px-3 py-4 space-y-4 bg-white">
      {/* Welcome Section */}
      <div className="text-center space-y-2">
        <div className="bg-purple-500 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-3">
          <h2 className="text-lg font-black text-black tracking-wider">
            🎮 CHOOSE GAME 🎮
          </h2>
        </div>
        <div className="bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] p-2">
          <p className="text-xs font-black text-black">
            PICK & PLAY!
          </p>
        </div>
      </div>

      {/* Games Section */}
      <section className="space-y-3">
        {/* Coin Flip Game */}
        <div className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-3">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-purple-500 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center">
              <span className="text-2xl">🪙</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-sm font-black text-black tracking-wide">COIN FLIP</h3>
                <div className="bg-red-500 border-2 border-black px-1 py-0.5">
                  <span className="text-xs font-black text-white">HOT!</span>
                </div>
              </div>
              <p className="text-xs font-black text-black opacity-80 mb-1">
                HEADS OR TAILS
              </p>
              <div className="flex items-center justify-between text-xs font-black text-black">
                <span className="text-xs">0.001-1 MON</span>
                <span className="bg-purple-500 border border-black px-1 py-0.5 text-xs">2X</span>
              </div>
            </div>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <button className="w-full h-10 bg-purple-500 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all duration-100 font-black text-black text-sm tracking-wider">
                🎯 PLAY COIN FLIP
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-[100vw] max-h-[100vh] w-full h-full bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-none p-0 m-0">
              <div className="h-full overflow-y-auto">
                <RetroCoinFlipGame />
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Dice Game */}
        <div className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-3">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-blue-400 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center">
              <span className="text-2xl">🎲</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-sm font-black text-black tracking-wide">DICE ROLL</h3>
                <div className="bg-blue-500 border-2 border-black px-1 py-0.5">
                  <span className="text-xs font-black text-white">STRATEGY</span>
                </div>
              </div>
              <p className="text-xs font-black text-black opacity-80 mb-1">
                OVER/UNDER TARGET
              </p>
              <div className="flex items-center justify-between text-xs font-black text-black">
                <span className="text-xs">0.001-0.5 MON</span>
                <span className="bg-blue-400 border border-black px-1 py-0.5 text-xs">98X</span>
              </div>
            </div>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <button className="w-full h-10 bg-blue-400 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all duration-100 font-black text-black text-sm tracking-wider">
                🎯 PLAY DICE ROLL
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-[100vw] max-h-[100vh] w-full h-full bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-none p-0 m-0">
              <div className="h-full overflow-y-auto">
                <RetroDiceGame />
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Mines Game */}
        <div className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-3">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-green-400 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center">
              <span className="text-2xl">💎</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-sm font-black text-black tracking-wide">MINES</h3>
                <div className="bg-purple-500 border-2 border-black px-1 py-0.5">
                  <span className="text-xs font-black text-white">DANGER!</span>
                </div>
              </div>
              <p className="text-xs font-black text-black opacity-80 mb-1">
                FIND DIAMONDS
              </p>
              <div className="flex items-center justify-between text-xs font-black text-black">
                <span className="text-xs">0.001-0.5 MON</span>
                <span className="bg-green-400 border border-black px-1 py-0.5 text-xs">24X</span>
              </div>
            </div>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <button className="w-full h-10 bg-green-400 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all duration-100 font-black text-black text-sm tracking-wider">
                🎯 PLAY MINES
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-[100vw] max-h-[100vh] w-full h-full bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-none p-0 m-0">
              <div className="h-full overflow-y-auto">
                <RetroMinesGame />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </section>

      {/* Wallet Actions Section */}
      <section className="space-y-3">
        <div className="bg-purple-500 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-3">
          <div className="bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] p-2 mb-3">
            <h3 className="text-sm font-black text-black text-center tracking-wider">
              💰 WALLET
            </h3>
          </div>
          <WalletActions />
        </div>
      </section>

      {/* Fun Animations */}
      <div className="text-center py-3">
        <div className="inline-flex animate-bounce">
          <span className="text-2xl">🎰</span>
        </div>
        <div className="inline-flex animate-pulse ml-2">
          <span className="text-2xl">💰</span>
        </div>
        <div className="inline-flex animate-bounce ml-2">
          <span className="text-2xl">🎲</span>
        </div>
      </div>
    </main>

    {/* Retro Footer */}
    <footer className="border-t-4 border-black bg-purple-500 shadow-[0px_-4px_0px_0px_rgba(0,0,0,1)] mt-4">
      <div className="px-3 py-3 text-center">
        <div className="bg-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] px-3 py-1 inline-block">
          <p className="text-xs font-black text-black tracking-wider">
            © MONAD CASINO
          </p>
        </div>
      </div>
    </footer>
  </div>
  )
}

export function Demo() {
  return (
    <CasinoProvider>
      <CasinoContent />
    </CasinoProvider>
  )
}
