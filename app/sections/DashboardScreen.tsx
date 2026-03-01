'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { FiTrendingUp, FiDollarSign, FiUsers, FiMusic, FiBarChart2, FiChevronDown, FiChevronUp, FiLoader } from 'react-icons/fi'
import { callAIAgent } from '@/lib/aiAgent'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts'

const ANALYTICS_AGENT = '69a3ba9d26c363d650771ac9'

interface AnalyticsResult {
  summary?: string
  top_trends?: string[]
  revenue_analysis?: string
  audience_insights?: string
  recommendations?: string[]
  growth_score?: string
}

interface DashboardScreenProps {
  onSetActiveAgent: (agentId: string | null) => void
}

const MONTHLY_DATA = [
  { month: 'Sep', streams: 5200 },
  { month: 'Oct', streams: 7800 },
  { month: 'Nov', streams: 6400 },
  { month: 'Dec', streams: 12100 },
  { month: 'Jan', streams: 9600 },
  { month: 'Feb', streams: 11300 },
]

const GENRE_DATA = [
  { name: 'Hip Hop', value: 42 },
  { name: 'Electronic', value: 28 },
  { name: 'R&B', value: 18 },
  { name: 'Other', value: 12 },
]

const TOP_TRACKS_DATA = [
  { name: 'Neon Pulse', streams: 12400 },
  { name: 'Midnight Haze', streams: 9800 },
  { name: 'Gravity Well', streams: 7200 },
  { name: 'Solar Wind', streams: 5600 },
  { name: 'Deep Resonance', streams: 4100 },
]

const CHART_COLORS = [
  'hsl(80, 76%, 53%)',
  'hsl(338, 95%, 56%)',
  'hsl(190, 81%, 67%)',
  'hsl(261, 100%, 75%)',
  'hsl(35, 100%, 50%)',
]

function renderMarkdown(text: string) {
  if (!text) return null
  return (
    <div className="space-y-2">
      {text.split('\n').map((line, i) => {
        if (line.startsWith('### ')) return <h4 key={i} className="font-semibold text-sm mt-3 mb-1">{line.slice(4)}</h4>
        if (line.startsWith('## ')) return <h3 key={i} className="font-semibold text-base mt-3 mb-1">{line.slice(3)}</h3>
        if (line.startsWith('# ')) return <h2 key={i} className="font-bold text-lg mt-4 mb-2">{line.slice(2)}</h2>
        if (line.startsWith('- ') || line.startsWith('* ')) return <li key={i} className="ml-4 list-disc text-sm">{formatInline(line.slice(2))}</li>
        if (/^\d+\.\s/.test(line)) return <li key={i} className="ml-4 list-decimal text-sm">{formatInline(line.replace(/^\d+\.\s/, ''))}</li>
        if (!line.trim()) return <div key={i} className="h-1" />
        return <p key={i} className="text-sm">{formatInline(line)}</p>
      })}
    </div>
  )
}

function formatInline(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g)
  if (parts.length === 1) return text
  return parts.map((part, i) => i % 2 === 1 ? <strong key={i} className="font-semibold">{part}</strong> : part)
}

export default function DashboardScreen({ onSetActiveAgent }: DashboardScreenProps) {
  const [insights, setInsights] = useState<AnalyticsResult | null>(null)
  const [insightsLoading, setInsightsLoading] = useState(false)
  const [insightsError, setInsightsError] = useState<string | null>(null)
  const [insightsOpen, setInsightsOpen] = useState(true)

  const stats = {
    totalStreams: '47.2K',
    revenue: '$1,284',
    followers: '3.2K',
    topTrack: 'Neon Pulse',
    topTrackStreams: '12.4K',
  }

  const handleGenerateInsights = async () => {
    setInsightsLoading(true)
    setInsightsError(null)
    onSetActiveAgent(ANALYTICS_AGENT)
    try {
      const message = `Analyze this artist's streaming data:\nTotal Streams: ${stats.totalStreams}\nMonthly Revenue: ${stats.revenue}\nTop Track: ${stats.topTrack} (${stats.topTrackStreams} streams)\nFollowers: ${stats.followers}\nDemographics: {"18-24": 45, "25-34": 32, "35+": 23}\nMonthly Streams: ${JSON.stringify(MONTHLY_DATA)}`
      const result = await callAIAgent(message, ANALYTICS_AGENT)
      if (result.success) {
        const data = result?.response?.result
        setInsights({
          summary: data?.summary ?? '',
          top_trends: Array.isArray(data?.top_trends) ? data.top_trends : [],
          revenue_analysis: data?.revenue_analysis ?? '',
          audience_insights: data?.audience_insights ?? '',
          recommendations: Array.isArray(data?.recommendations) ? data.recommendations : [],
          growth_score: data?.growth_score ?? '',
        })
      } else {
        setInsightsError(result?.error ?? 'Failed to generate insights')
      }
    } catch {
      setInsightsError('Network error while generating insights')
    }
    setInsightsLoading(false)
    onSetActiveAgent(null)
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      <h2 className="text-xl font-bold text-foreground">Artist Dashboard</h2>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="border border-border bg-card">
          <CardContent className="p-3">
            <div className="flex items-center gap-2 mb-1">
              <FiTrendingUp className="w-4 h-4 text-primary" />
              <span className="text-xs font-mono text-muted-foreground">STREAMS</span>
            </div>
            <p className="text-2xl font-bold text-foreground">{stats.totalStreams}</p>
          </CardContent>
        </Card>
        <Card className="border border-border bg-card">
          <CardContent className="p-3">
            <div className="flex items-center gap-2 mb-1">
              <FiDollarSign className="w-4 h-4 text-accent" />
              <span className="text-xs font-mono text-muted-foreground">REVENUE</span>
            </div>
            <p className="text-2xl font-bold text-foreground">{stats.revenue}</p>
          </CardContent>
        </Card>
        <Card className="border border-border bg-card">
          <CardContent className="p-3">
            <div className="flex items-center gap-2 mb-1">
              <FiUsers className="w-4 h-4 text-primary" />
              <span className="text-xs font-mono text-muted-foreground">FOLLOWERS</span>
            </div>
            <p className="text-2xl font-bold text-foreground">{stats.followers}</p>
          </CardContent>
        </Card>
        <Card className="border border-border bg-card">
          <CardContent className="p-3">
            <div className="flex items-center gap-2 mb-1">
              <FiMusic className="w-4 h-4 text-accent" />
              <span className="text-xs font-mono text-muted-foreground">TOP TRACK</span>
            </div>
            <p className="text-sm font-bold text-foreground truncate">{stats.topTrack}</p>
            <p className="text-xs text-muted-foreground">{stats.topTrackStreams} streams</p>
          </CardContent>
        </Card>
      </div>

      {/* Streams Over Time */}
      <Card className="border border-border bg-card">
        <CardHeader className="pb-2"><CardTitle className="text-sm font-mono">STREAMS OVER TIME</CardTitle></CardHeader>
        <CardContent>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MONTHLY_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(70, 8%, 22%)" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'hsl(50, 6%, 58%)' }} />
                <YAxis tick={{ fontSize: 11, fill: 'hsl(50, 6%, 58%)' }} />
                <Tooltip contentStyle={{ background: 'hsl(70, 10%, 16%)', border: '1px solid hsl(70, 8%, 22%)', borderRadius: 0, color: 'hsl(60, 30%, 96%)' }} />
                <Line type="monotone" dataKey="streams" stroke="hsl(80, 76%, 53%)" strokeWidth={2} dot={{ fill: 'hsl(80, 76%, 53%)', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Genre & Top Tracks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Card className="border border-border bg-card">
          <CardHeader className="pb-2"><CardTitle className="text-sm font-mono">GENRE BREAKDOWN</CardTitle></CardHeader>
          <CardContent>
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={GENRE_DATA} cx="50%" cy="50%" innerRadius={35} outerRadius={60} paddingAngle={2} dataKey="value">
                    {GENRE_DATA.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: 'hsl(70, 10%, 16%)', border: '1px solid hsl(70, 8%, 22%)', borderRadius: 0, color: 'hsl(60, 30%, 96%)' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {GENRE_DATA.map((g, i) => (
                <div key={g.name} className="flex items-center gap-1 text-xs">
                  <div className="w-2 h-2" style={{ background: CHART_COLORS[i % CHART_COLORS.length] }} />
                  <span className="text-muted-foreground">{g.name} ({g.value}%)</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border bg-card">
          <CardHeader className="pb-2"><CardTitle className="text-sm font-mono">TOP 5 TRACKS</CardTitle></CardHeader>
          <CardContent>
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={TOP_TRACKS_DATA} layout="vertical">
                  <XAxis type="number" tick={{ fontSize: 10, fill: 'hsl(50, 6%, 58%)' }} />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: 'hsl(50, 6%, 58%)' }} width={90} />
                  <Tooltip contentStyle={{ background: 'hsl(70, 10%, 16%)', border: '1px solid hsl(70, 8%, 22%)', borderRadius: 0, color: 'hsl(60, 30%, 96%)' }} />
                  <Bar dataKey="streams" fill="hsl(52, 100%, 62%)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Insights */}
      <Card className="border border-border bg-card">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-mono flex items-center gap-2">
              <FiBarChart2 className="w-4 h-4 text-primary" /> AI INSIGHTS
            </CardTitle>
            <Button size="sm" variant="outline" className="gap-2" onClick={handleGenerateInsights} disabled={insightsLoading}>
              {insightsLoading ? <><FiLoader className="w-3 h-3 animate-spin" /> Generating...</> : 'Generate Insights'}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {insightsError && <p className="text-sm text-destructive mb-2">{insightsError}</p>}

          {insightsLoading && (
            <div className="space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          )}

          {!insights && !insightsLoading && (
            <p className="text-sm text-muted-foreground py-4 text-center">Click &quot;Generate Insights&quot; to get AI-powered analytics for your music</p>
          )}

          {insights && !insightsLoading && (
            <Collapsible open={insightsOpen} onOpenChange={setInsightsOpen}>
              <CollapsibleTrigger className="flex items-center gap-2 text-sm text-foreground font-medium w-full">
                {insightsOpen ? <FiChevronUp className="w-4 h-4" /> : <FiChevronDown className="w-4 h-4" />}
                Analytics Report
                {insights.growth_score && <Badge className="ml-auto bg-primary text-primary-foreground text-xs">Score: {insights.growth_score}</Badge>}
              </CollapsibleTrigger>
              <CollapsibleContent className="mt-3 space-y-4">
                {insights.summary && (
                  <div>
                    <p className="text-xs font-mono text-muted-foreground uppercase mb-1">Summary</p>
                    <div className="text-foreground">{renderMarkdown(insights.summary)}</div>
                  </div>
                )}
                {(insights.top_trends?.length ?? 0) > 0 && (
                  <div>
                    <p className="text-xs font-mono text-muted-foreground uppercase mb-1">Top Trends</p>
                    <div className="space-y-1">
                      {Array.isArray(insights.top_trends) && insights.top_trends.map((t, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm text-foreground">
                          <FiTrendingUp className="w-3 h-3 text-primary mt-1 flex-shrink-0" />
                          <span>{t}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {insights.revenue_analysis && (
                  <div>
                    <p className="text-xs font-mono text-muted-foreground uppercase mb-1">Revenue Analysis</p>
                    <div className="text-foreground">{renderMarkdown(insights.revenue_analysis)}</div>
                  </div>
                )}
                {insights.audience_insights && (
                  <div>
                    <p className="text-xs font-mono text-muted-foreground uppercase mb-1">Audience Insights</p>
                    <div className="text-foreground">{renderMarkdown(insights.audience_insights)}</div>
                  </div>
                )}
                {(insights.recommendations?.length ?? 0) > 0 && (
                  <div>
                    <p className="text-xs font-mono text-muted-foreground uppercase mb-1">Recommendations</p>
                    <div className="space-y-1">
                      {Array.isArray(insights.recommendations) && insights.recommendations.map((r, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm text-foreground">
                          <span className="text-primary font-mono text-xs mt-0.5">{i + 1}.</span>
                          <span>{r}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CollapsibleContent>
            </Collapsible>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
