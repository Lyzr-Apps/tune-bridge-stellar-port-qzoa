'use client'

import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'
import { FiPlay, FiTrendingUp, FiMusic } from 'react-icons/fi'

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
}

interface HomeDiscoverProps {
  tracks: Track[]
  artists: Artist[]
  onPlayTrack: (track: Track) => void
  onViewArtist: (artistId: string) => void
}

const GENRES = ['Hip Hop', 'Electronic', 'R&B', 'Indie', 'Pop', 'Jazz', 'Rock', 'Lo-fi']

export default function HomeDiscover({ tracks, artists, onPlayTrack, onViewArtist }: HomeDiscoverProps) {
  const trending = tracks.slice(0, 6)
  const newReleases = tracks.slice(3, 9)
  const topTracks = tracks.slice(6, 12)

  return (
    <div className="flex-1 overflow-y-auto pb-4">
      {/* Hero Banner */}
      <div className="relative bg-gradient-to-br from-primary/20 via-accent/10 to-background p-6 border-b border-border">
        <div className="max-w-lg">
          <Badge className="mb-2 bg-primary text-primary-foreground">NEW</Badge>
          <h2 className="text-2xl font-bold text-foreground mb-1">Weekly Spotlight</h2>
          <p className="text-sm text-muted-foreground mb-4">Discover this week&apos;s hottest releases curated by SoundWave editors.</p>
          <Button className="gap-2">
            <FiPlay className="w-4 h-4" /> Play All
          </Button>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Trending Now */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <FiTrendingUp className="w-5 h-5 text-primary" />
            <h3 className="text-base font-bold text-foreground">Trending Now</h3>
          </div>
          <ScrollArea className="w-full">
            <div className="flex gap-3 pb-2">
              {trending.map((track) => (
                <button
                  key={track.id}
                  className="flex-shrink-0 w-36 text-left group"
                  onClick={() => onPlayTrack(track)}
                >
                  <div className={`w-36 h-36 ${track.color} flex items-center justify-center relative border border-border`}>
                    <span className="text-3xl font-bold text-white/80 font-mono">{track.title.charAt(0)}</span>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 flex items-center justify-center transition-all">
                      <FiPlay className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <p className="text-sm font-medium text-foreground mt-1.5 truncate">{track.title}</p>
                  <p className="text-xs text-muted-foreground truncate">{track.artist}</p>
                </button>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </section>

        {/* New Releases */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <FiMusic className="w-5 h-5 text-accent" />
            <h3 className="text-base font-bold text-foreground">New Releases</h3>
          </div>
          <ScrollArea className="w-full">
            <div className="flex gap-3 pb-2">
              {newReleases.map((track) => (
                <button
                  key={`nr-${track.id}`}
                  className="flex-shrink-0 w-36 text-left group"
                  onClick={() => onPlayTrack(track)}
                >
                  <div className={`w-36 h-36 ${track.color} flex items-center justify-center relative border border-border`}>
                    <span className="text-3xl font-bold text-white/80 font-mono">{track.title.charAt(0)}</span>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 flex items-center justify-center transition-all">
                      <FiPlay className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <p className="text-sm font-medium text-foreground mt-1.5 truncate">{track.title}</p>
                  <p className="text-xs text-muted-foreground truncate">{track.artist}</p>
                </button>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </section>

        {/* Top Artists */}
        <section>
          <h3 className="text-base font-bold text-foreground mb-3">Top Artists</h3>
          <ScrollArea className="w-full">
            <div className="flex gap-3 pb-2">
              {artists.map((artist) => (
                <button
                  key={artist.id}
                  className="flex-shrink-0 w-24 text-center"
                  onClick={() => onViewArtist(artist.id)}
                >
                  <div className={`w-20 h-20 mx-auto ${artist.color} flex items-center justify-center border border-border`}>
                    <span className="text-2xl font-bold text-white/80 font-mono">{artist.initial}</span>
                  </div>
                  <p className="text-xs font-medium text-foreground mt-1 truncate">{artist.name}</p>
                  <p className="text-xs text-muted-foreground">{artist.followers}</p>
                </button>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </section>

        {/* Genres */}
        <section>
          <h3 className="text-base font-bold text-foreground mb-3">Browse Genres</h3>
          <div className="grid grid-cols-4 gap-2">
            {GENRES.map((genre, i) => {
              const colors = ['bg-gradient-to-br from-red-600 to-red-900', 'bg-gradient-to-br from-blue-600 to-blue-900', 'bg-gradient-to-br from-purple-600 to-purple-900', 'bg-gradient-to-br from-green-600 to-green-900', 'bg-gradient-to-br from-pink-600 to-pink-900', 'bg-gradient-to-br from-cyan-600 to-cyan-900', 'bg-gradient-to-br from-orange-600 to-orange-900', 'bg-gradient-to-br from-indigo-600 to-indigo-900']
              return (
                <div key={genre} className={`${colors[i]} p-3 border border-border h-16 flex items-end`}>
                  <span className="text-xs font-bold text-white">{genre}</span>
                </div>
              )
            })}
          </div>
        </section>

        {/* Ad Banner */}
        <div className="border border-border bg-secondary p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-mono">Sponsored</p>
            <p className="text-sm font-medium text-foreground mt-1">Go Premium -- ad-free streaming</p>
          </div>
          <Button variant="outline" size="sm">Learn More</Button>
        </div>

        {/* Top Tracks List */}
        <section>
          <h3 className="text-base font-bold text-foreground mb-3">Top Tracks This Week</h3>
          <div className="space-y-1">
            {topTracks.map((track, i) => (
              <button
                key={`top-${track.id}`}
                className="w-full flex items-center gap-3 p-2 hover:bg-secondary transition-colors text-left"
                onClick={() => onPlayTrack(track)}
              >
                <span className="text-sm font-mono text-muted-foreground w-6 text-right">{i + 1}</span>
                <div className={`w-10 h-10 flex-shrink-0 ${track.color} flex items-center justify-center border border-border`}>
                  <span className="text-sm font-bold text-white/80 font-mono">{track.title.charAt(0)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{track.title}</p>
                  <p className="text-xs text-muted-foreground truncate">{track.artist}</p>
                </div>
                <span className="text-xs text-muted-foreground font-mono">{track.duration}</span>
                <span className="text-xs text-muted-foreground">{track.streams}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
