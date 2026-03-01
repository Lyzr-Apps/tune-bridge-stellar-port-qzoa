'use client'

import React from 'react'
import { FiHome, FiSearch, FiDisc, FiUpload, FiUser } from 'react-icons/fi'

type Screen = 'home' | 'search' | 'library' | 'upload' | 'profile' | 'artist' | 'nowplaying' | 'dashboard'

interface BottomNavProps {
  currentScreen: Screen
  onNavigate: (screen: Screen) => void
  isArtist: boolean
}

export default function BottomNav({ currentScreen, onNavigate, isArtist }: BottomNavProps) {
  const navItems: { id: Screen; icon: React.ReactNode; label: string; artistOnly?: boolean }[] = [
    { id: 'home', icon: <FiHome className="w-5 h-5" />, label: 'Home' },
    { id: 'search', icon: <FiSearch className="w-5 h-5" />, label: 'Search' },
    { id: 'library', icon: <FiDisc className="w-5 h-5" />, label: 'Library' },
    { id: 'upload', icon: <FiUpload className="w-5 h-5" />, label: 'Upload', artistOnly: true },
    { id: 'profile', icon: <FiUser className="w-5 h-5" />, label: 'Profile' },
  ]

  const visibleItems = navItems.filter(item => !item.artistOnly || isArtist)

  return (
    <nav className="bg-card border-t border-border flex items-center justify-around py-2 px-1 flex-shrink-0">
      {visibleItems.map(item => {
        const isActive = currentScreen === item.id || (item.id === 'profile' && currentScreen === 'dashboard')
        return (
          <button
            key={item.id}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 transition-colors ${isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
            onClick={() => onNavigate(item.id)}
          >
            {item.icon}
            <span className="text-[10px] font-mono">{item.label}</span>
          </button>
        )
      })}
    </nav>
  )
}

// Mini Player Component
interface Track {
  id: string
  title: string
  artist: string
  color: string
}

interface MiniPlayerProps {
  currentTrack: Track | null
  isPlaying: boolean
  onTogglePlay: () => void
  onOpenNowPlaying: () => void
  progress: number
}

export function MiniPlayer({ currentTrack, isPlaying, onTogglePlay, onOpenNowPlaying, progress }: MiniPlayerProps) {
  if (!currentTrack) return null

  return (
    <div className="bg-card border-t border-border flex-shrink-0">
      <div className="h-0.5 bg-muted">
        <div className="h-full bg-primary transition-all" style={{ width: `${progress}%` }} />
      </div>
      <button
        className="w-full flex items-center gap-3 p-2 text-left"
        onClick={onOpenNowPlaying}
      >
        <div className={`w-10 h-10 flex-shrink-0 ${currentTrack.color} flex items-center justify-center border border-border`}>
          <span className="text-sm font-bold text-white/80 font-mono">{currentTrack.title.charAt(0)}</span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-foreground truncate">{currentTrack.title}</p>
          <p className="text-xs text-muted-foreground truncate">{currentTrack.artist}</p>
        </div>
        <button
          className="p-2 text-foreground hover:text-primary transition-colors"
          onClick={(e) => { e.stopPropagation(); onTogglePlay() }}
        >
          {isPlaying ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21" /></svg>
          )}
        </button>
      </button>
    </div>
  )
}
