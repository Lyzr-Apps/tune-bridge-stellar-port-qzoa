'use client'

import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { FiMusic, FiEye, FiEyeOff, FiMic, FiDisc } from 'react-icons/fi'

interface LandingAuthProps {
  onLogin: (role: 'artist' | 'listener') => void
}

export default function LandingAuth({ onLogin }: LandingAuthProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [role, setRole] = useState<'artist' | 'listener'>('listener')
  const [authTab, setAuthTab] = useState('login')
  const [showForgot, setShowForgot] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    confirmPassword: '',
    forgotEmail: '',
  })

  const handleSubmit = () => {
    onLogin(role)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-3">
          <div className="w-12 h-12 bg-primary flex items-center justify-center">
            <FiMusic className="w-7 h-7 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-bold text-foreground font-mono tracking-tight">SOUNDWAVE</h1>
        </div>
        <p className="text-muted-foreground text-sm">Stream. Create. Connect.</p>
      </div>

      <Card className="w-full max-w-md border border-border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg text-center text-card-foreground">Welcome</CardTitle>
          <div className="flex gap-2 mt-3">
            <Button
              variant={role === 'listener' ? 'default' : 'outline'}
              className="flex-1 gap-2"
              onClick={() => setRole('listener')}
            >
              <FiDisc className="w-4 h-4" /> Listener
            </Button>
            <Button
              variant={role === 'artist' ? 'default' : 'outline'}
              className="flex-1 gap-2"
              onClick={() => setRole('artist')}
            >
              <FiMic className="w-4 h-4" /> Artist
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={authTab} onValueChange={setAuthTab}>
            <TabsList className="w-full">
              <TabsTrigger value="login" className="flex-1">Log In</TabsTrigger>
              <TabsTrigger value="signup" className="flex-1">Sign Up</TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="space-y-4 mt-4">
              <div>
                <Label htmlFor="login-email">Email</Label>
                <Input
                  id="login-email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="login-password">Password</Label>
                <div className="relative">
                  <Input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <Button className="w-full" onClick={handleSubmit}>
                Log In as {role === 'artist' ? 'Artist' : 'Listener'}
              </Button>
              <button
                className="w-full text-sm text-muted-foreground hover:text-primary underline"
                onClick={() => setShowForgot(true)}
              >
                Forgot password?
              </button>
            </TabsContent>

            <TabsContent value="signup" className="space-y-4 mt-4">
              <div>
                <Label htmlFor="signup-name">{role === 'artist' ? 'Artist Name' : 'Display Name'}</Label>
                <Input
                  id="signup-name"
                  placeholder={role === 'artist' ? 'Your artist name' : 'Your display name'}
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="signup-email">Email</Label>
                <Input
                  id="signup-email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="signup-password">Password</Label>
                <div className="relative">
                  <Input
                    id="signup-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Create password"
                    value={formData.password}
                    onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FiEyeOff className="w-4 h-4" /> : <FiEye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div>
                <Label htmlFor="signup-confirm">Confirm Password</Label>
                <Input
                  id="signup-confirm"
                  type="password"
                  placeholder="Confirm password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                />
              </div>
              <Button className="w-full" onClick={handleSubmit}>
                Create {role === 'artist' ? 'Artist' : 'Listener'} Account
              </Button>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {showForgot && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-sm border border-border bg-card">
            <CardHeader>
              <CardTitle className="text-base">Reset Password</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Email Address</Label>
                <Input
                  type="email"
                  placeholder="you@example.com"
                  value={formData.forgotEmail}
                  onChange={(e) => setFormData(prev => ({ ...prev, forgotEmail: e.target.value }))}
                />
              </div>
              <Button className="w-full" onClick={() => setShowForgot(false)}>
                Send Reset Link
              </Button>
              <Button variant="outline" className="w-full" onClick={() => setShowForgot(false)}>
                Cancel
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
