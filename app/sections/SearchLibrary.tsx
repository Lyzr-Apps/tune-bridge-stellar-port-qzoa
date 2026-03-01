'use client'

import React, { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { FiSearch, FiPlay, FiHeart, FiX } from 'react-icons/fi'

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

interface SearchScreenProps {
  tracks: Track[]
  artists: Artist[]
  onPlayTrack: (track: Track) => void
  onViewArtist: (artistId: string) => void
}

const FILTERS = ['All', 'Artists', 'Singles', 'Albums', 'EPs', 'Genres']

export default function SearchScreen({ tracks, artists, onPlayTrack, onViewArtist }: SearchScreenProps) {
  const [query, setQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredTracks = tracks.filter(t => {
    if (!query) return true
    const q = query.toLowerCase()
    return t.title.toLowerCase().includes(q) || t.artist.toLowerCase().includes(q) || t.genre.toLowerCase().includes(q)
  })

  const filteredArtists = artists.filter(a => {
    if (!query) return true
    return a.name.toLowerCase().includes(query.toLowerCase())
  })

  const showArtists = activeFilter === 'All' || activeFilter === 'Artists'
  const showTracks = activeFilter !== 'Artists'

  return (
    <div className="flex-1 overflow-y-auto p-4">
      <h2 className="text-xl font-bold text-foreground mb-4">Search</h2>

      <div className="relative mb-4">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search songs, artists, genres..."
          className="pl-10 pr-10"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            onClick={() => setQuery('')}
          >
            <FiX className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex gap-2 mb-4 flex-wrap">
        {FILTERS.map(f => (
          <Badge
            key={f}
            variant={activeFilter === f ? 'default' : 'outline'}
            className="cursor-pointer"
            onClick={() => setActiveFilter(f)}
          >
            {f}
          </Badge>
        ))}
      </div>

      {!query ? (
        <div className="text-center py-12">
          <FiSearch className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground text-sm">Search for tracks, artists, or genres</p>
        </div>
      ) : (
        <div className="space-y-4">
          {showArtists && filteredArtists.length > 0 && (
            <section>
              <h3 className="text-sm font-bold text-foreground mb-2 uppercase tracking-wider font-mono">Artists</h3>
              <div className="space-y-1">
                {filteredArtists.map(artist => (
                  <button
                    key={artist.id}
                    className="w-full flex items-center gap-3 p-2 hover:bg-secondary transition-colors text-left"
                    onClick={() => onViewArtist(artist.id)}
                  >
                    <div className={`w-10 h-10 ${artist.color} flex items-center justify-center border border-border`}>
                      <span className="text-sm font-bold text-white/80 font-mono">{artist.initial}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{artist.name}</p>
                      <p className="text-xs text-muted-foreground">{artist.followers} followers</p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {showTracks && filteredTracks.length > 0 && (
            <section>
              <h3 className="text-sm font-bold text-foreground mb-2 uppercase tracking-wider font-mono">Tracks</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {filteredTracks.map(track => (
                  <button
                    key={track.id}
                    className="text-left group"
                    onClick={() => onPlayTrack(track)}
                  >
                    <div className={`w-full aspect-square ${track.color} flex items-center justify-center relative border border-border`}>
                      <span className="text-3xl font-bold text-white/80 font-mono">{track.title.charAt(0)}</span>
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 flex items-center justify-center transition-all">
                        <FiPlay className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </div>
                    <p className="text-sm font-medium text-foreground mt-1 truncate">{track.title}</p>
                    <p className="text-xs text-muted-foreground truncate">{track.artist}</p>
                  </button>
                ))}
              </div>
            </section>
          )}

          {filteredTracks.length === 0 && filteredArtists.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground text-sm">No results for &quot;{query}&quot;</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// Library Screen Component
interface LibraryScreenProps {
  tracks: Track[]
  artists: Artist[]
  onPlayTrack: (track: Track) => void
  onViewArtist: (artistId: string) => void
  likedTracks: string[]
  onToggleLike: (trackId: string) => void
}

export function LibraryScreen({ tracks, artists, onPlayTrack, onViewArtist, likedTracks, onToggleLike }: LibraryScreenProps) {
  const liked = tracks.filter(t => likedTracks.includes(t.id))

  return (
    <div className="flex-1 overflow-y-auto p-4">
      <h2 className="text-xl font-bold text-foreground mb-4">Your Library</h2>

      <Tabs defaultValue="liked">
        <TabsList className="w-full">
          <TabsTrigger value="liked" className="flex-1">Liked Songs</TabsTrigger>
          <TabsTrigger value="playlists" className="flex-1">Playlists</TabsTrigger>
          <TabsTrigger value="following" className="flex-1">Following</TabsTrigger>
        </TabsList>

        <TabsContent value="liked" className="mt-4">
          {liked.length === 0 ? (
            <div className="text-center py-12">
              <FiHeart className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">No liked songs yet</p>
              <p className="text-xs text-muted-foreground mt-1">Tap the heart icon on any track to save it here</p>
            </div>
          ) : (
            <div className="space-y-1">
              {liked.map((track, i) => (
                <div key={track.id} className="flex items-center gap-3 p-2 hover:bg-secondary transition-colors">
                  <span className="text-sm font-mono text-muted-foreground w-6 text-right">{i + 1}</span>
                  <button className="flex-1 flex items-center gap-3 text-left" onClick={() => onPlayTrack(track)}>
                    <div className={`w-10 h-10 flex-shrink-0 ${track.color} flex items-center justify-center border border-border`}>
                      <span className="text-sm font-bold text-white/80 font-mono">{track.title.charAt(0)}</span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{track.title}</p>
                      <p className="text-xs text-muted-foreground truncate">{track.artist}</p>
                    </div>
                  </button>
                  <button onClick={() => onToggleLike(track.id)}>
                    <FiHeart className="w-4 h-4 text-destructive fill-destructive" />
                  </button>
                  <span className="text-xs text-muted-foreground font-mono">{track.duration}</span>
                </div>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="playlists" className="mt-4">
          <div className="text-center py-12">
            <FiPlay className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">No playlists yet</p>
            <p className="text-xs text-muted-foreground mt-1">Create a playlist to organize your music</p>
          </div>
        </TabsContent>

        <TabsContent value="following" className="mt-4">
          {artists.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-sm text-muted-foreground">You are not following any artists</p>
            </div>
          ) : (
            <div className="space-y-2">
              {artists.slice(0, 4).map(artist => (
                <button
                  key={artist.id}
                  className="w-full flex items-center gap-3 p-2 hover:bg-secondary transition-colors text-left"
                  onClick={() => onViewArtist(artist.id)}
                >
                  <div className={`w-12 h-12 ${artist.color} flex items-center justify-center border border-border`}>
                    <span className="text-lg font-bold text-white/80 font-mono">{artist.initial}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{artist.name}</p>
                    <p className="text-xs text-muted-foreground">{artist.followers} followers</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
