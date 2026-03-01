'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Slider } from '@/components/ui/slider'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { FiChevronDown, FiHeart, FiShare2, FiShuffle, FiSkipBack, FiSkipForward, FiRepeat, FiPlay, FiVolume2 } from 'react-icons/fi'

interface Track {
  id: string
  title: string
  artist: string
  genre: string
  color: string
  streams: string
  duration: string
}

interface Artist {
  id: string
  name: string
  followers: string
  color: string
  initial: string
  bio?: string
}

// Now Playing Full Screen
interface NowPlayingProps {
  track: Track | null
  isPlaying: boolean
  onTogglePlay: () => void
  onClose: () => void
  progress: number
  onSeek: (val: number) => void
  volume: number
  onVolumeChange: (val: number) => void
  isLiked: boolean
  onToggleLike: () => void
  onNext: () => void
  onPrev: () => void
  shuffle: boolean
  onToggleShuffle: () => void
  repeat: boolean
  onToggleRepeat: () => void
}

export default function NowPlaying({
  track, isPlaying, onTogglePlay, onClose, progress, onSeek,
  volume, onVolumeChange, isLiked, onToggleLike, onNext, onPrev,
  shuffle, onToggleShuffle, repeat, onToggleRepeat,
}: NowPlayingProps) {
  if (!track) return null

  const elapsed = Math.floor((progress / 100) * 210)
  const mins = Math.floor(elapsed / 60)
  const secs = elapsed % 60

  return (
    <div className="fixed inset-0 z-40 bg-background flex flex-col">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <button onClick={onClose}>
          <FiChevronDown className="w-6 h-6 text-foreground" />
        </button>
        <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Now Playing</span>
        <div className="w-6" />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className={`w-64 h-64 md:w-72 md:h-72 ${track.color} flex items-center justify-center border border-border mb-8`}>
          <span className="text-7xl font-bold text-white/80 font-mono">{track.title.charAt(0)}</span>
        </div>

        <div className="w-full max-w-sm text-center mb-6">
          <h2 className="text-xl font-bold text-foreground">{track.title}</h2>
          <p className="text-sm text-muted-foreground">{track.artist}</p>
          <Badge variant="outline" className="mt-2 text-xs">{track.genre}</Badge>
        </div>

        <div className="w-full max-w-sm mb-4">
          <Slider
            value={[progress]}
            onValueChange={(v) => onSeek(v[0])}
            max={100}
            step={0.1}
            className="w-full"
          />
          <div className="flex justify-between mt-1">
            <span className="text-xs font-mono text-muted-foreground">{mins}:{secs.toString().padStart(2, '0')}</span>
            <span className="text-xs font-mono text-muted-foreground">{track.duration}</span>
          </div>
        </div>

        <div className="flex items-center gap-6 mb-6">
          <button className={`transition-colors ${shuffle ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`} onClick={onToggleShuffle}>
            <FiShuffle className="w-5 h-5" />
          </button>
          <button className="text-foreground hover:text-primary transition-colors" onClick={onPrev}>
            <FiSkipBack className="w-6 h-6" />
          </button>
          <button
            className="w-14 h-14 bg-primary flex items-center justify-center text-primary-foreground hover:bg-primary/90 transition-colors"
            onClick={onTogglePlay}
          >
            {isPlaying ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" /></svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,3 20,12 6,21" /></svg>
            )}
          </button>
          <button className="text-foreground hover:text-primary transition-colors" onClick={onNext}>
            <FiSkipForward className="w-6 h-6" />
          </button>
          <button className={`transition-colors ${repeat ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`} onClick={onToggleRepeat}>
            <FiRepeat className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-4 w-full max-w-sm">
          <button onClick={onToggleLike}>
            <FiHeart className={`w-5 h-5 transition-colors ${isLiked ? 'text-destructive fill-destructive' : 'text-muted-foreground hover:text-foreground'}`} />
          </button>
          <div className="flex items-center gap-2 flex-1">
            <FiVolume2 className="w-4 h-4 text-muted-foreground" />
            <Slider
              value={[volume]}
              onValueChange={(v) => onVolumeChange(v[0])}
              max={100}
              step={1}
              className="flex-1"
            />
          </div>
          <button className="text-muted-foreground hover:text-foreground">
            <FiShare2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

// Artist Page Component
interface ArtistPageProps {
  artist: Artist | null
  tracks: Track[]
  onPlayTrack: (track: Track) => void
  onBack: () => void
}

export function ArtistPage({ artist, tracks, onPlayTrack, onBack }: ArtistPageProps) {
  if (!artist) return null

  const artistTracks = tracks.filter(t => t.artist === artist.name)

  return (
    <div className="flex-1 overflow-y-auto">
      <div className={`${artist.color} p-6 relative`}>
        <button className="absolute top-4 left-4 text-white/80 hover:text-white" onClick={onBack}>
          <FiChevronDown className="w-6 h-6 rotate-90" />
        </button>
        <div className="pt-8 pb-4">
          <div className="w-20 h-20 bg-black/20 flex items-center justify-center border border-white/20 mb-3">
            <span className="text-3xl font-bold text-white font-mono">{artist.initial}</span>
          </div>
          <h2 className="text-2xl font-bold text-white">{artist.name}</h2>
          <p className="text-sm text-white/70">{artist.followers} followers</p>
        </div>
      </div>

      <div className="p-4">
        <div className="flex gap-2 mb-4">
          <Button size="sm" className="gap-2"><FiPlay className="w-4 h-4" /> Play All</Button>
          <Button size="sm" variant="outline">Follow</Button>
        </div>

        {artist.bio && (
          <p className="text-sm text-muted-foreground mb-4">{artist.bio}</p>
        )}

        <Tabs defaultValue="tracks">
          <TabsList>
            <TabsTrigger value="tracks">Tracks</TabsTrigger>
            <TabsTrigger value="about">About</TabsTrigger>
          </TabsList>
          <TabsContent value="tracks" className="mt-3">
            {artistTracks.length === 0 ? (
              <p className="text-sm text-muted-foreground py-8 text-center">No tracks available</p>
            ) : (
              <div className="space-y-1">
                {artistTracks.map((track, i) => (
                  <button
                    key={track.id}
                    className="w-full flex items-center gap-3 p-2 hover:bg-secondary transition-colors text-left"
                    onClick={() => onPlayTrack(track)}
                  >
                    <span className="text-sm font-mono text-muted-foreground w-6 text-right">{i + 1}</span>
                    <div className={`w-10 h-10 ${track.color} flex items-center justify-center border border-border`}>
                      <span className="text-sm font-bold text-white/80 font-mono">{track.title.charAt(0)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{track.title}</p>
                      <Badge variant="outline" className="text-xs">{track.genre}</Badge>
                    </div>
                    <span className="text-xs text-muted-foreground font-mono">{track.duration}</span>
                  </button>
                ))}
              </div>
            )}
          </TabsContent>
          <TabsContent value="about" className="mt-3">
            <p className="text-sm text-muted-foreground">{artist.bio || 'No bio available.'}</p>
            <div className="mt-4">
              <p className="text-xs text-muted-foreground font-mono">Followers: {artist.followers}</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
