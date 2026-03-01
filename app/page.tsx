'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { FiMusic, FiBarChart2, FiShield } from 'react-icons/fi'

import LandingAuth from './sections/LandingAuth'
import HomeDiscover from './sections/HomeDiscover'
import SearchScreen, { LibraryScreen } from './sections/SearchLibrary'
import BottomNav, { MiniPlayer } from './sections/Navigation'
import NowPlaying, { ArtistPage } from './sections/PlayerScreens'
import UploadWizard from './sections/UploadWizard'
import DashboardScreen from './sections/DashboardScreen'

// --- ErrorBoundary ---
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false, error: '' }
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error.message }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
          <div className="text-center p-8 max-w-md">
            <h2 className="text-xl font-semibold mb-2">Something went wrong</h2>
            <p className="text-muted-foreground mb-4 text-sm">{this.state.error}</p>
            <button onClick={() => this.setState({ hasError: false, error: '' })} className="px-4 py-2 bg-primary text-primary-foreground text-sm">Try again</button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

// --- Types ---
type Screen = 'home' | 'search' | 'library' | 'upload' | 'profile' | 'artist' | 'nowplaying' | 'dashboard'

interface Track {
  id: string; title: string; artist: string; genre: string; color: string; streams: string; duration: string
}

interface Artist {
  id: string; name: string; followers: string; color: string; initial: string; bio?: string
}

// --- Mock Data ---
const MOCK_TRACKS: Track[] = [
  { id: 't1', title: 'Neon Pulse', artist: 'KVRA', genre: 'Electronic', color: 'bg-gradient-to-br from-cyan-500 to-blue-700', streams: '12.4K', duration: '3:28' },
  { id: 't2', title: 'Midnight Haze', artist: 'Luna Vox', genre: 'R&B', color: 'bg-gradient-to-br from-purple-500 to-indigo-800', streams: '9.8K', duration: '4:02' },
  { id: 't3', title: 'Gravity Well', artist: 'Orion Beat', genre: 'Hip Hop', color: 'bg-gradient-to-br from-orange-500 to-red-700', streams: '7.2K', duration: '3:15' },
  { id: 't4', title: 'Solar Wind', artist: 'KVRA', genre: 'Electronic', color: 'bg-gradient-to-br from-yellow-400 to-orange-600', streams: '5.6K', duration: '3:52' },
  { id: 't5', title: 'Deep Resonance', artist: 'Bass Theory', genre: 'Electronic', color: 'bg-gradient-to-br from-green-500 to-teal-700', streams: '4.1K', duration: '5:18' },
  { id: 't6', title: 'Velvet Dawn', artist: 'Luna Vox', genre: 'R&B', color: 'bg-gradient-to-br from-pink-500 to-rose-700', streams: '6.3K', duration: '3:44' },
  { id: 't7', title: 'Chrome Hearts', artist: 'Nyx Collective', genre: 'Indie', color: 'bg-gradient-to-br from-slate-500 to-gray-700', streams: '3.8K', duration: '4:11' },
  { id: 't8', title: 'Afterglow', artist: 'Solaris', genre: 'Pop', color: 'bg-gradient-to-br from-amber-400 to-yellow-600', streams: '8.9K', duration: '3:05' },
  { id: 't9', title: 'Phantom Drift', artist: 'Orion Beat', genre: 'Hip Hop', color: 'bg-gradient-to-br from-red-500 to-rose-800', streams: '5.2K', duration: '2:58' },
  { id: 't10', title: 'Lucid State', artist: 'Bass Theory', genre: 'Lo-fi', color: 'bg-gradient-to-br from-indigo-500 to-violet-700', streams: '4.7K', duration: '4:32' },
  { id: 't11', title: 'Tidal Lock', artist: 'KVRA', genre: 'Electronic', color: 'bg-gradient-to-br from-teal-400 to-cyan-700', streams: '3.3K', duration: '3:39' },
  { id: 't12', title: 'Ember Trail', artist: 'Solaris', genre: 'Pop', color: 'bg-gradient-to-br from-rose-400 to-pink-700', streams: '7.6K', duration: '3:22' },
]

const MOCK_ARTISTS: Artist[] = [
  { id: 'a1', name: 'KVRA', followers: '8.4K', color: 'bg-gradient-to-br from-cyan-500 to-blue-700', initial: 'K', bio: 'Berlin-based electronic producer blending techno, ambient, and experimental beats. Known for immersive live sets and richly textured soundscapes.' },
  { id: 'a2', name: 'Luna Vox', followers: '5.1K', color: 'bg-gradient-to-br from-purple-500 to-indigo-800', initial: 'L', bio: 'R&B vocalist and songwriter from Atlanta. Silky vocals over neo-soul production. Two EPs released in 2025.' },
  { id: 'a3', name: 'Orion Beat', followers: '6.7K', color: 'bg-gradient-to-br from-orange-500 to-red-700', initial: 'O', bio: 'Hip hop producer and rapper. Raw lyricism meets crisp 808s. Featured on multiple curated playlists.' },
  { id: 'a4', name: 'Bass Theory', followers: '3.9K', color: 'bg-gradient-to-br from-green-500 to-teal-700', initial: 'B', bio: 'Deep electronic and lo-fi producer. Creating sonic landscapes for late-night listening.' },
  { id: 'a5', name: 'Solaris', followers: '12.2K', color: 'bg-gradient-to-br from-amber-400 to-yellow-600', initial: 'S', bio: 'Pop artist and multi-instrumentalist. Catchy melodies with indie undertones.' },
  { id: 'a6', name: 'Nyx Collective', followers: '2.8K', color: 'bg-gradient-to-br from-slate-500 to-gray-700', initial: 'N', bio: 'Indie collective from Portland. Genre-bending experimental rock.' },
]

const AGENTS = [
  { id: '69a3ba9c46437b1e52ccc659', name: 'Music Metadata', purpose: 'Generates descriptions, tags, and SEO keywords', icon: <FiMusic className="w-3 h-3" /> },
  { id: '69a3ba9c615c2690e736d14b', name: 'Content Moderation', purpose: 'Reviews releases for policy compliance', icon: <FiShield className="w-3 h-3" /> },
  { id: '69a3ba9d26c363d650771ac9', name: 'Analytics Insights', purpose: 'AI-powered analytics and growth insights', icon: <FiBarChart2 className="w-3 h-3" /> },
]

export default function Page() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [role, setRole] = useState<'artist' | 'listener'>('listener')
  const [currentScreen, setCurrentScreen] = useState<Screen>('home')
  const [prevScreen, setPrevScreen] = useState<Screen>('home')
  const [useSampleData, setUseSampleData] = useState(false)

  // Player state
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [volume, setVolume] = useState(75)
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState(false)
  const [likedTracks, setLikedTracks] = useState<string[]>([])

  // Artist page state
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null)

  // Agent status
  const [activeAgentId, setActiveAgentId] = useState<string | null>(null)

  // Sample data effect
  useEffect(() => {
    if (useSampleData) {
      setCurrentTrack(MOCK_TRACKS[0])
      setIsPlaying(true)
      setProgress(42)
      setLikedTracks(['t1', 't3', 't5', 't6', 't8'])
    } else {
      setCurrentTrack(null)
      setIsPlaying(false)
      setProgress(0)
      setLikedTracks([])
    }
  }, [useSampleData])

  // Simulate progress
  useEffect(() => {
    if (!isPlaying) return
    const interval = setInterval(() => {
      setProgress(p => p >= 100 ? 0 : p + 0.2)
    }, 200)
    return () => clearInterval(interval)
  }, [isPlaying])

  const handleLogin = useCallback((r: 'artist' | 'listener') => {
    setRole(r)
    setLoggedIn(true)
    setCurrentScreen('home')
  }, [])

  const handlePlayTrack = useCallback((track: Track) => {
    setCurrentTrack(track)
    setIsPlaying(true)
    setProgress(0)
  }, [])

  const handleTogglePlay = useCallback(() => setIsPlaying(p => !p), [])

  const handleNavigate = useCallback((screen: Screen) => {
    if (screen === 'profile') {
      setCurrentScreen(role === 'artist' ? 'dashboard' : 'home')
    } else {
      setPrevScreen(currentScreen)
      setCurrentScreen(screen)
    }
  }, [role, currentScreen])

  const handleViewArtist = useCallback((artistId: string) => {
    const artist = MOCK_ARTISTS.find(a => a.id === artistId) ?? null
    setSelectedArtist(artist)
    setPrevScreen(currentScreen)
    setCurrentScreen('artist')
  }, [currentScreen])

  const handleToggleLike = useCallback((trackId: string) => {
    setLikedTracks(prev => prev.includes(trackId) ? prev.filter(id => id !== trackId) : [...prev, trackId])
  }, [])

  const handleNextTrack = useCallback(() => {
    if (!currentTrack) return
    const idx = MOCK_TRACKS.findIndex(t => t.id === currentTrack.id)
    const next = MOCK_TRACKS[(idx + 1) % MOCK_TRACKS.length]
    setCurrentTrack(next)
    setProgress(0)
  }, [currentTrack])

  const handlePrevTrack = useCallback(() => {
    if (!currentTrack) return
    const idx = MOCK_TRACKS.findIndex(t => t.id === currentTrack.id)
    const prev = MOCK_TRACKS[(idx - 1 + MOCK_TRACKS.length) % MOCK_TRACKS.length]
    setCurrentTrack(prev)
    setProgress(0)
  }, [currentTrack])

  if (!loggedIn) {
    return (
      <ErrorBoundary>
        <LandingAuth onLogin={handleLogin} />
      </ErrorBoundary>
    )
  }

  const showNowPlaying = currentScreen === 'nowplaying'

  return (
    <ErrorBoundary>
      <div className="min-h-screen h-screen bg-background text-foreground flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="flex items-center justify-between px-4 py-2 border-b border-border bg-card flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-primary flex items-center justify-center">
              <FiMusic className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-sm font-bold font-mono text-foreground tracking-tight">SOUNDWAVE</span>
            {role === 'artist' && <Badge variant="outline" className="text-xs ml-1">Artist</Badge>}
          </div>
          <div className="flex items-center gap-2">
            <Label htmlFor="sample-toggle" className="text-xs text-muted-foreground">Sample Data</Label>
            <Switch id="sample-toggle" checked={useSampleData} onCheckedChange={setUseSampleData} />
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col overflow-hidden">
          {currentScreen === 'home' && (
            <HomeDiscover tracks={MOCK_TRACKS} artists={MOCK_ARTISTS} onPlayTrack={handlePlayTrack} onViewArtist={handleViewArtist} />
          )}
          {currentScreen === 'search' && (
            <SearchScreen tracks={MOCK_TRACKS} artists={MOCK_ARTISTS} onPlayTrack={handlePlayTrack} onViewArtist={handleViewArtist} />
          )}
          {currentScreen === 'library' && (
            <LibraryScreen tracks={MOCK_TRACKS} artists={MOCK_ARTISTS} onPlayTrack={handlePlayTrack} onViewArtist={handleViewArtist} likedTracks={likedTracks} onToggleLike={handleToggleLike} />
          )}
          {currentScreen === 'upload' && role === 'artist' && (
            <UploadWizard onSetActiveAgent={setActiveAgentId} />
          )}
          {currentScreen === 'dashboard' && role === 'artist' && (
            <DashboardScreen onSetActiveAgent={setActiveAgentId} />
          )}
          {currentScreen === 'artist' && (
            <ArtistPage artist={selectedArtist} tracks={MOCK_TRACKS} onPlayTrack={handlePlayTrack} onBack={() => setCurrentScreen(prevScreen)} />
          )}
        </main>

        {/* Agent Status Panel */}
        <div className="px-4 py-1 border-t border-border bg-card flex-shrink-0">
          <div className="flex items-center gap-4 overflow-x-auto">
            {AGENTS.map(agent => (
              <div key={agent.id} className="flex items-center gap-1.5 flex-shrink-0">
                <div className={`w-1.5 h-1.5 ${activeAgentId === agent.id ? 'bg-accent animate-pulse' : 'bg-muted-foreground/40'}`} />
                {agent.icon}
                <span className="text-[10px] font-mono text-muted-foreground whitespace-nowrap">{agent.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Mini Player */}
        <MiniPlayer
          currentTrack={currentTrack}
          isPlaying={isPlaying}
          onTogglePlay={handleTogglePlay}
          onOpenNowPlaying={() => { setPrevScreen(currentScreen); setCurrentScreen('nowplaying') }}
          progress={progress}
        />

        {/* Bottom Nav */}
        <BottomNav currentScreen={currentScreen} onNavigate={handleNavigate} isArtist={role === 'artist'} />

        {/* Full Screen Now Playing */}
        {showNowPlaying && (
          <NowPlaying
            track={currentTrack}
            isPlaying={isPlaying}
            onTogglePlay={handleTogglePlay}
            onClose={() => setCurrentScreen(prevScreen)}
            progress={progress}
            onSeek={setProgress}
            volume={volume}
            onVolumeChange={setVolume}
            isLiked={currentTrack ? likedTracks.includes(currentTrack.id) : false}
            onToggleLike={() => currentTrack && handleToggleLike(currentTrack.id)}
            onNext={handleNextTrack}
            onPrev={handlePrevTrack}
            shuffle={shuffle}
            onToggleShuffle={() => setShuffle(s => !s)}
            repeat={repeat}
            onToggleRepeat={() => setRepeat(r => !r)}
          />
        )}
      </div>
    </ErrorBoundary>
  )
}
