'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { FiUpload, FiMusic, FiImage, FiCheck, FiAlertTriangle, FiLoader, FiArrowLeft, FiArrowRight } from 'react-icons/fi'
import { callAIAgent } from '@/lib/aiAgent'

const MUSIC_METADATA_AGENT = '69a3ba9c46437b1e52ccc659'
const CONTENT_MODERATION_AGENT = '69a3ba9c615c2690e736d14b'

interface MetadataResult {
  description?: string
  genre_tags?: string[]
  mood_tags?: string[]
  seo_keywords?: string[]
  target_audience?: string
  release_summary?: string
}

interface ModerationResult {
  approved?: boolean
  explicit_content?: boolean
  flags?: string[]
  compliance_notes?: string
  recommendation?: string
}

interface UploadWizardProps {
  onSetActiveAgent: (agentId: string | null) => void
}

const STEPS = ['Release Type', 'Files', 'Details', 'Review & Submit']

export default function UploadWizard({ onSetActiveAgent }: UploadWizardProps) {
  const [step, setStep] = useState(0)
  const [releaseType, setReleaseType] = useState('')
  const [audioFiles, setAudioFiles] = useState<string[]>([])
  const [artworkFile, setArtworkFile] = useState<string | null>(null)
  const [formData, setFormData] = useState({ title: '', artist: '', genre: '', notes: '' })
  const [metadata, setMetadata] = useState<MetadataResult | null>(null)
  const [metadataLoading, setMetadataLoading] = useState(false)
  const [metadataError, setMetadataError] = useState<string | null>(null)
  const [moderation, setModeration] = useState<ModerationResult | null>(null)
  const [moderationLoading, setModerationLoading] = useState(false)
  const [moderationError, setModerationError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const handleAudioDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const files = Array.from(e.dataTransfer.files).map(f => f.name)
    setAudioFiles(prev => [...prev, ...files])
  }

  const handleAudioInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files).map(f => f.name)
      setAudioFiles(prev => [...prev, ...files])
    }
  }

  const handleArtworkInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setArtworkFile(e.target.files[0].name)
    }
  }

  const handleGenerateMetadata = async () => {
    setMetadataLoading(true)
    setMetadataError(null)
    onSetActiveAgent(MUSIC_METADATA_AGENT)
    try {
      const message = `Generate metadata for this music release:\nTitle: ${formData.title}\nArtist: ${formData.artist}\nGenre: ${formData.genre}\nRelease Type: ${releaseType}\nNotes: ${formData.notes}`
      const result = await callAIAgent(message, MUSIC_METADATA_AGENT)
      if (result.success) {
        const data = result?.response?.result
        setMetadata({
          description: data?.description ?? '',
          genre_tags: Array.isArray(data?.genre_tags) ? data.genre_tags : [],
          mood_tags: Array.isArray(data?.mood_tags) ? data.mood_tags : [],
          seo_keywords: Array.isArray(data?.seo_keywords) ? data.seo_keywords : [],
          target_audience: data?.target_audience ?? '',
          release_summary: data?.release_summary ?? '',
        })
      } else {
        setMetadataError(result?.error ?? 'Failed to generate metadata')
      }
    } catch {
      setMetadataError('Network error while generating metadata')
    }
    setMetadataLoading(false)
    onSetActiveAgent(null)
  }

  const handleSubmitForReview = async () => {
    setModerationLoading(true)
    setModerationError(null)
    onSetActiveAgent(CONTENT_MODERATION_AGENT)
    try {
      const tags = [
        ...(Array.isArray(metadata?.genre_tags) ? metadata.genre_tags : []),
        ...(Array.isArray(metadata?.mood_tags) ? metadata.mood_tags : []),
      ]
      const message = `Review this content for policy compliance:\nTitle: ${formData.title}\nDescription: ${metadata?.description ?? formData.notes}\nTags: ${tags.join(', ')}\nGenre: ${formData.genre}`
      const result = await callAIAgent(message, CONTENT_MODERATION_AGENT)
      if (result.success) {
        const data = result?.response?.result
        setModeration({
          approved: data?.approved ?? false,
          explicit_content: data?.explicit_content ?? false,
          flags: Array.isArray(data?.flags) ? data.flags : [],
          compliance_notes: data?.compliance_notes ?? '',
          recommendation: data?.recommendation ?? '',
        })
        setSubmitted(true)
      } else {
        setModerationError(result?.error ?? 'Failed to moderate content')
      }
    } catch {
      setModerationError('Network error during content review')
    }
    setModerationLoading(false)
    onSetActiveAgent(null)
  }

  return (
    <div className="flex-1 overflow-y-auto p-4">
      <h2 className="text-xl font-bold text-foreground mb-4">Upload Release</h2>

      {/* Step Progress */}
      <div className="flex items-center gap-1 mb-6">
        {STEPS.map((s, i) => (
          <React.Fragment key={s}>
            <div className={`flex items-center gap-1.5 ${i <= step ? 'text-primary' : 'text-muted-foreground'}`}>
              <div className={`w-6 h-6 flex items-center justify-center border text-xs font-mono ${i < step ? 'bg-primary text-primary-foreground border-primary' : i === step ? 'border-primary text-primary' : 'border-border'}`}>
                {i < step ? <FiCheck className="w-3 h-3" /> : i + 1}
              </div>
              <span className="text-xs hidden md:inline">{s}</span>
            </div>
            {i < STEPS.length - 1 && <div className={`flex-1 h-px ${i < step ? 'bg-primary' : 'bg-border'}`} />}
          </React.Fragment>
        ))}
      </div>

      {/* Step 0: Release Type */}
      {step === 0 && (
        <Card className="border border-border bg-card">
          <CardHeader><CardTitle className="text-base">Select Release Type</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {['Single', 'EP', 'Album', 'Mixtape'].map(type => (
              <button
                key={type}
                className={`w-full p-3 border text-left transition-colors ${releaseType === type ? 'border-primary bg-primary/10 text-foreground' : 'border-border hover:border-muted-foreground text-muted-foreground'}`}
                onClick={() => setReleaseType(type)}
              >
                <span className="font-medium">{type}</span>
                <span className="text-xs block mt-0.5">
                  {type === 'Single' && '1 track'}
                  {type === 'EP' && '2-6 tracks'}
                  {type === 'Album' && '7+ tracks'}
                  {type === 'Mixtape' && 'Any number of tracks'}
                </span>
              </button>
            ))}
            <Button className="w-full mt-4" disabled={!releaseType} onClick={() => setStep(1)}>
              Next <FiArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Step 1: Files */}
      {step === 1 && (
        <Card className="border border-border bg-card">
          <CardHeader><CardTitle className="text-base">Upload Files</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="mb-2 block">Audio Files</Label>
              <div
                className="border-2 border-dashed border-border p-8 text-center hover:border-primary transition-colors cursor-pointer"
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleAudioDrop}
                onClick={() => document.getElementById('audio-input')?.click()}
              >
                <FiMusic className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Drag & drop audio files or click to browse</p>
                <p className="text-xs text-muted-foreground mt-1">MP3, WAV, FLAC, AAC</p>
                <input id="audio-input" type="file" accept="audio/*" multiple className="hidden" onChange={handleAudioInput} />
              </div>
              {audioFiles.length > 0 && (
                <div className="mt-2 space-y-1">
                  {audioFiles.map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-foreground p-1 bg-secondary">
                      <FiMusic className="w-3 h-3 text-primary" />
                      <span className="truncate">{f}</span>
                      <button className="ml-auto text-muted-foreground hover:text-destructive" onClick={() => setAudioFiles(prev => prev.filter((_, idx) => idx !== i))}>x</button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div>
              <Label className="mb-2 block">Cover Artwork</Label>
              <div
                className="border-2 border-dashed border-border p-6 text-center hover:border-primary transition-colors cursor-pointer"
                onClick={() => document.getElementById('artwork-input')?.click()}
              >
                <FiImage className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">{artworkFile || 'Upload cover artwork (JPG, PNG)'}</p>
                <input id="artwork-input" type="file" accept="image/*" className="hidden" onChange={handleArtworkInput} />
              </div>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setStep(0)}><FiArrowLeft className="w-4 h-4 mr-2" /> Back</Button>
              <Button className="flex-1" onClick={() => setStep(2)}>Next <FiArrowRight className="w-4 h-4 ml-2" /></Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Details */}
      {step === 2 && (
        <Card className="border border-border bg-card">
          <CardHeader><CardTitle className="text-base">Release Details</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label>Title *</Label>
              <Input placeholder="Release title" value={formData.title} onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))} />
            </div>
            <div>
              <Label>Artist Name *</Label>
              <Input placeholder="Your artist name" value={formData.artist} onChange={(e) => setFormData(prev => ({ ...prev, artist: e.target.value }))} />
            </div>
            <div>
              <Label>Genre *</Label>
              <Select value={formData.genre} onValueChange={(v) => setFormData(prev => ({ ...prev, genre: v }))}>
                <SelectTrigger><SelectValue placeholder="Select genre" /></SelectTrigger>
                <SelectContent>
                  {['Hip Hop', 'Electronic', 'R&B', 'Pop', 'Rock', 'Jazz', 'Indie', 'Lo-fi', 'Classical', 'Country'].map(g => (
                    <SelectItem key={g} value={g}>{g}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Notes / Description</Label>
              <Textarea placeholder="Describe your release..." value={formData.notes} onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))} rows={3} />
            </div>

            <Button variant="outline" className="w-full gap-2" onClick={handleGenerateMetadata} disabled={metadataLoading || !formData.title}>
              {metadataLoading ? <><FiLoader className="w-4 h-4 animate-spin" /> Generating...</> : <><FiMusic className="w-4 h-4" /> Generate Description with AI</>}
            </Button>

            {metadataError && <p className="text-sm text-destructive">{metadataError}</p>}

            {metadataLoading && (
              <div className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            )}

            {metadata && !metadataLoading && (
              <div className="border border-border p-3 space-y-3 bg-secondary">
                <div>
                  <p className="text-xs font-mono text-muted-foreground uppercase">AI-Generated Description</p>
                  <p className="text-sm text-foreground mt-1">{metadata.description}</p>
                </div>
                {metadata.release_summary && (
                  <div>
                    <p className="text-xs font-mono text-muted-foreground uppercase">Summary</p>
                    <p className="text-sm text-foreground mt-1">{metadata.release_summary}</p>
                  </div>
                )}
                {(metadata.genre_tags?.length ?? 0) > 0 && (
                  <div>
                    <p className="text-xs font-mono text-muted-foreground uppercase mb-1">Genre Tags</p>
                    <div className="flex flex-wrap gap-1">{Array.isArray(metadata.genre_tags) && metadata.genre_tags.map(t => <Badge key={t} variant="outline" className="text-xs">{t}</Badge>)}</div>
                  </div>
                )}
                {(metadata.mood_tags?.length ?? 0) > 0 && (
                  <div>
                    <p className="text-xs font-mono text-muted-foreground uppercase mb-1">Mood Tags</p>
                    <div className="flex flex-wrap gap-1">{Array.isArray(metadata.mood_tags) && metadata.mood_tags.map(t => <Badge key={t} variant="outline" className="text-xs">{t}</Badge>)}</div>
                  </div>
                )}
                {(metadata.seo_keywords?.length ?? 0) > 0 && (
                  <div>
                    <p className="text-xs font-mono text-muted-foreground uppercase mb-1">SEO Keywords</p>
                    <div className="flex flex-wrap gap-1">{Array.isArray(metadata.seo_keywords) && metadata.seo_keywords.map(t => <Badge key={t} className="text-xs bg-muted text-muted-foreground">{t}</Badge>)}</div>
                  </div>
                )}
                {metadata.target_audience && (
                  <div>
                    <p className="text-xs font-mono text-muted-foreground uppercase">Target Audience</p>
                    <p className="text-sm text-foreground mt-1">{metadata.target_audience}</p>
                  </div>
                )}
              </div>
            )}

            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setStep(1)}><FiArrowLeft className="w-4 h-4 mr-2" /> Back</Button>
              <Button className="flex-1" onClick={() => setStep(3)} disabled={!formData.title || !formData.genre}>Next <FiArrowRight className="w-4 h-4 ml-2" /></Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Review & Submit */}
      {step === 3 && (
        <div className="space-y-4">
          <Card className="border border-border bg-card">
            <CardHeader><CardTitle className="text-base">Review Your Release</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-muted-foreground text-xs font-mono">TYPE</span><p className="text-foreground">{releaseType}</p></div>
                <div><span className="text-muted-foreground text-xs font-mono">GENRE</span><p className="text-foreground">{formData.genre}</p></div>
                <div className="col-span-2"><span className="text-muted-foreground text-xs font-mono">TITLE</span><p className="text-foreground font-medium">{formData.title}</p></div>
                <div className="col-span-2"><span className="text-muted-foreground text-xs font-mono">ARTIST</span><p className="text-foreground">{formData.artist}</p></div>
                {audioFiles.length > 0 && (
                  <div className="col-span-2"><span className="text-muted-foreground text-xs font-mono">FILES</span><p className="text-foreground">{audioFiles.length} audio file(s){artworkFile ? ', 1 artwork' : ''}</p></div>
                )}
              </div>
              {metadata?.description && (
                <div><span className="text-muted-foreground text-xs font-mono">AI DESCRIPTION</span><p className="text-sm text-foreground mt-1">{metadata.description}</p></div>
              )}
            </CardContent>
          </Card>

          {!submitted && (
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setStep(2)}><FiArrowLeft className="w-4 h-4 mr-2" /> Back</Button>
              <Button className="flex-1 gap-2" onClick={handleSubmitForReview} disabled={moderationLoading}>
                {moderationLoading ? <><FiLoader className="w-4 h-4 animate-spin" /> Reviewing...</> : <><FiCheck className="w-4 h-4" /> Submit for Review</>}
              </Button>
            </div>
          )}

          {moderationLoading && (
            <Card className="border border-border bg-card">
              <CardContent className="py-6">
                <div className="flex items-center gap-3">
                  <FiLoader className="w-5 h-5 animate-spin text-primary" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Content review in progress...</p>
                    <p className="text-xs text-muted-foreground">Our AI is checking your release for compliance</p>
                  </div>
                </div>
                <Progress value={66} className="mt-3" />
              </CardContent>
            </Card>
          )}

          {moderationError && <p className="text-sm text-destructive">{moderationError}</p>}

          {moderation && submitted && (
            <Card className={`border ${moderation.approved ? 'border-accent' : 'border-destructive'} bg-card`}>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  {moderation.approved ? <FiCheck className="w-5 h-5 text-accent" /> : <FiAlertTriangle className="w-5 h-5 text-destructive" />}
                  {moderation.approved ? 'Release Approved' : 'Review Required'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {moderation.explicit_content && <Badge className="bg-destructive text-destructive-foreground">Explicit Content</Badge>}
                {(moderation.flags?.length ?? 0) > 0 && (
                  <div>
                    <p className="text-xs font-mono text-muted-foreground uppercase mb-1">Flags</p>
                    <div className="flex flex-wrap gap-1">{Array.isArray(moderation.flags) && moderation.flags.map(f => <Badge key={f} variant="outline" className="text-xs border-destructive text-destructive">{f}</Badge>)}</div>
                  </div>
                )}
                {moderation.compliance_notes && (
                  <div>
                    <p className="text-xs font-mono text-muted-foreground uppercase">Compliance Notes</p>
                    <p className="text-sm text-foreground mt-1">{moderation.compliance_notes}</p>
                  </div>
                )}
                {moderation.recommendation && (
                  <div>
                    <p className="text-xs font-mono text-muted-foreground uppercase">Recommendation</p>
                    <p className="text-sm text-foreground mt-1">{moderation.recommendation}</p>
                  </div>
                )}
                {moderation.approved && (
                  <Button className="w-full mt-2 gap-2"><FiCheck className="w-4 h-4" /> Publish Release</Button>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  )
}
