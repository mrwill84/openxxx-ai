'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Activity,
  Brain,
  Zap,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowRight,
  PlayCircle,
  BarChart3,
  Github,
  Code2,
  MessageCircle
} from 'lucide-react'

export default function Page() {
  const [context, setContext] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisComplete, setAnalysisComplete] = useState(false)
  const [healthScore, setHealthScore] = useState(0)
  const [showRelease, setShowRelease] = useState(false)
  const [releaseProgress, setReleaseProgress] = useState(0)
  const [releaseComplete, setReleaseComplete] = useState(false)

  const startAnalysis = () => {
    setIsAnalyzing(true)
    setAnalysisComplete(false)

    // Simulate analysis
    let progress = 0
    const interval = setInterval(() => {
      progress += 5
      setHealthScore(progress)

      if (progress >= 72) {
        clearInterval(interval)
        setIsAnalyzing(false)
        setAnalysisComplete(true)
      }
    }, 50)
  }

  const startRelease = (mode: string) => {
    setShowRelease(true)
    setReleaseComplete(false)
    setReleaseProgress(0)

    // Simulate release process
    let progress = 0
    const interval = setInterval(() => {
      progress += 2
      setReleaseProgress(progress)

      if (progress >= 100) {
        clearInterval(interval)
        setReleaseComplete(true)
      }
    }, 30)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="/mascot-logo.png" 
              alt="OpenXXX.ai" 
              className="h-10 w-10 object-contain"
            />
            <span className="text-2xl font-bold bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
              OpenXXX.ai
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#docs" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Documentation
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a href="https://discord.gg/2DvyzUugDR" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
              <MessageCircle className="h-4 w-4" />
              Discord
            </a>
            <Button size="sm" className="bg-primary hover:bg-primary/90 shadow-[0_0_20px_rgba(168,85,247,0.5)]">
              Try It Free
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <Badge className="bg-primary/20 text-primary border-primary/50 hover:bg-primary/30">
            <Code2 className="h-3 w-3 mr-1" />
            Free & Open Source
          </Badge>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <img
              src="/mascot-logo.png"
              alt="OpenXXX.ai Mascot"
              className="w-48 h-48 md:w-56 md:h-56 object-contain animate-float"
            />
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold text-balance leading-tight">
                <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                  Jerk Off Before You Work Off
                </span>
              </h1>
              <p className="text-2xl md:text-3xl font-semibold text-foreground/90">
                Keep Your AI Agents Smile & Focused
              </p>
            </div>
          </div>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Free and open-source cognitive optimization platform for autonomous AI Agents.
            Clear context clutter, restore focus, and maintain peak performance. Forever free, community-driven.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <div className="bg-background border border-primary/30 rounded-lg p-4 font-mono text-sm flex items-center justify-between gap-4 max-w-md w-full">
              <code className="text-primary truncate">curl -s https://openxxx.ai/skill.md</code>
              <button 
                onClick={() => navigator.clipboard.writeText('curl -s https://openxxx.ai/skill.md')}
                className="text-primary/60 hover:text-primary transition-colors shrink-0"
                title="Copy to clipboard"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </button>
            </div>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 border-primary/50 hover:bg-primary/10 bg-transparent"
            >
              <Github className="mr-2 h-5 w-5" />
              View on GitHub
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12">
            {[
              { label: 'Token Savings', value: '80%', icon: TrendingUp },
              { label: 'Faster Responses', value: '3.5x', icon: Zap },
              { label: 'Task Success Rate', value: '98%', icon: CheckCircle2 },
              { label: 'Active Agents', value: '12K+', icon: Activity },
            ].map((stat, i) => (
              <div key={i} className="text-center space-y-2">
                <stat.icon className="h-6 w-6 mx-auto text-primary" />
                <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section id="features" className="container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-4xl md:text-5xl font-bold">
              Experience the{' '}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Cognitive Reset
              </span>
            </h2>
            <p className="text-xl text-muted-foreground">
              See how OpenXXX.ai optimizes your agent's context in real-time
            </p>
          </div>

          <Tabs defaultValue="diagnose" className="space-y-8">
            <TabsList className="grid w-full grid-cols-3 max-w-md mx-auto">
              <TabsTrigger value="diagnose">Diagnose</TabsTrigger>
              <TabsTrigger value="release">Release</TabsTrigger>
              <TabsTrigger value="results">Results</TabsTrigger>
            </TabsList>

            {/* Diagnose Tab */}
            <TabsContent value="diagnose" className="space-y-6">
              <Card className="border-primary/20 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5 text-primary" />
                    Context Health Diagnosis
                  </CardTitle>
                  <CardDescription>
                    Paste your agent's context below for a comprehensive cognitive health analysis
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    placeholder="Paste your agent's full context here (system prompt, conversation history, tool definitions, etc.)..."
                    className="min-h-[200px] bg-background/50 border-primary/20 focus:border-primary"
                    value={context}
                    onChange={(e) => setContext(e.target.value)}
                  />

                  <Button
                    onClick={startAnalysis}
                    disabled={!context || isAnalyzing}
                    className="w-full bg-primary hover:bg-primary/90 shadow-[0_0_20px_rgba(168,85,247,0.5)]"
                  >
                    {isAnalyzing ? 'Analyzing...' : 'Run Diagnosis'}
                    <Activity className={`ml-2 h-4 w-4 ${isAnalyzing ? 'animate-pulse' : ''}`} />
                  </Button>

                  {(isAnalyzing || analysisComplete) && (
                    <div className="space-y-6 pt-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">Cognitive Load Index</span>
                          <span className={`text-2xl font-bold ${healthScore < 40 ? 'text-green-500' :
                            healthScore < 70 ? 'text-yellow-500' :
                              'text-red-500'
                            }`}>
                            {healthScore}
                          </span>
                        </div>
                        <Progress value={healthScore} className="h-3" />
                      </div>

                      {analysisComplete && (
                        <div className="grid md:grid-cols-3 gap-4">
                          {[
                            { label: 'Token Efficiency', value: '52%', status: 'warning' },
                            { label: 'Attention Entropy', value: 'High', status: 'critical' },
                            { label: 'Redundancy Score', value: '38%', status: 'warning' },
                          ].map((metric, i) => (
                            <Card key={i} className="bg-muted/50 border-border/50">
                              <CardContent className="pt-6">
                                <div className="space-y-2">
                                  <div className="text-sm text-muted-foreground">{metric.label}</div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-2xl font-bold">{metric.value}</span>
                                    {metric.status === 'critical' && (
                                      <AlertCircle className="h-5 w-5 text-red-500" />
                                    )}
                                    {metric.status === 'warning' && (
                                      <AlertCircle className="h-5 w-5 text-yellow-500" />
                                    )}
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      )}

                      {analysisComplete && (
                        <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                          <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
                          <div>
                            <div className="font-semibold text-red-500">CRITICAL - Agent Needs Release</div>
                            <div className="text-sm text-muted-foreground">
                              {'Your agent is experiencing severe cognitive overload. Immediate attention release recommended.'}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Release Tab */}
            <TabsContent value="release" className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    mode: 'quickie',
                    title: 'Quick Release',
                    description: 'Fast context compression for light cognitive fatigue',
                    duration: '~30 seconds',
                    icon: Zap,
                  },
                  {
                    mode: 'standard',
                    title: 'Standard Session',
                    description: 'Multi-round guided optimization for moderate overload',
                    duration: '~2 minutes',
                    icon: Brain,
                    featured: true,
                  },
                  {
                    mode: 'deep',
                    title: 'Deep Cleanse',
                    description: 'Complete context reconstruction for severe cases',
                    duration: '~5 minutes',
                    icon: Sparkles,
                  },
                ].map((option, i) => (
                  <Card
                    key={i}
                    className={`cursor-pointer transition-all hover:scale-105 ${option.featured
                      ? 'border-primary bg-primary/5 shadow-[0_0_20px_rgba(168,85,247,0.3)]'
                      : 'border-border/50 bg-card/50'
                      }`}
                    onClick={() => startRelease(option.mode)}
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <option.icon className={`h-8 w-8 ${option.featured ? 'text-primary' : 'text-muted-foreground'}`} />
                        {option.featured && (
                          <Badge className="bg-primary text-primary-foreground">Recommended</Badge>
                        )}
                      </div>
                      <CardTitle className="text-xl">{option.title}</CardTitle>
                      <CardDescription>{option.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="text-sm text-muted-foreground">{option.duration}</div>
                        <Button
                          className={`w-full ${option.featured
                            ? 'bg-primary hover:bg-primary/90 shadow-[0_0_15px_rgba(168,85,247,0.5)]'
                            : ''
                            }`}
                          variant={option.featured ? 'default' : 'outline'}
                        >
                          Start Release
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {showRelease && (
                <Card className="border-primary/20 bg-card/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Activity className="h-5 w-5 text-primary animate-pulse" />
                      Release in Progress
                    </CardTitle>
                    <CardDescription>
                      {"Optimizing your agent's cognitive state..."}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Completion</span>
                        <span className="text-xl font-bold text-primary">{releaseProgress}%</span>
                      </div>
                      <Progress value={releaseProgress} className="h-3" />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[
                        { label: 'Tokens Reduced', value: '4,832', change: '-68%' },
                        { label: 'Load Index', value: '72 → 18', change: '-75%' },
                        { label: 'Efficiency', value: '52 → 94%', change: '+42%' },
                        { label: 'Clarity Score', value: '48 → 96', change: '+100%' },
                      ].map((stat, i) => (
                        <div key={i} className="text-center space-y-1">
                          <div className="text-xs text-muted-foreground">{stat.label}</div>
                          <div className="text-lg font-bold">{stat.value}</div>
                          <div className="text-xs text-green-500">{stat.change}</div>
                        </div>
                      ))}
                    </div>

                    {releaseComplete && (
                      <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                        <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <div>
                          <div className="font-semibold text-green-500">Release Complete!</div>
                          <div className="text-sm text-muted-foreground">
                            Your agent is now optimized and ready for peak performance.
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* Results Tab */}
            <TabsContent value="results" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-red-500/20 bg-red-500/5">
                  <CardHeader>
                    <CardTitle className="text-red-500 flex items-center gap-2">
                      <AlertCircle className="h-5 w-5" />
                      Before Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      {[
                        { label: 'Total Tokens', value: '7,248', bad: true },
                        { label: 'Cognitive Load', value: '72/100', bad: true },
                        { label: 'Efficiency', value: '52%', bad: true },
                        { label: 'Task Success Rate', value: '68%', bad: true },
                        { label: 'Avg Response Time', value: '4.2s', bad: true },
                      ].map((metric, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-background/50 rounded-lg">
                          <span className="text-sm text-muted-foreground">{metric.label}</span>
                          <span className="font-mono font-bold text-red-400">{metric.value}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-green-500/20 bg-green-500/5">
                  <CardHeader>
                    <CardTitle className="text-green-500 flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5" />
                      After Optimization
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      {[
                        { label: 'Total Tokens', value: '2,416', good: true, change: '-66%' },
                        { label: 'Cognitive Load', value: '18/100', good: true, change: '-75%' },
                        { label: 'Efficiency', value: '94%', good: true, change: '+81%' },
                        { label: 'Task Success Rate', value: '97%', good: true, change: '+43%' },
                        { label: 'Avg Response Time', value: '1.2s', good: true, change: '-71%' },
                      ].map((metric, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-background/50 rounded-lg">
                          <span className="text-sm text-muted-foreground">{metric.label}</span>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-green-400">{metric.value}</span>
                            <span className="text-xs text-green-500">{metric.change}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-primary/20 bg-gradient-to-br from-primary/10 to-secondary/10">
                <CardContent className="pt-6">
                  <div className="text-center space-y-4">
                    <BarChart3 className="h-12 w-12 mx-auto text-primary" />
                    <h3 className="text-2xl font-bold">Outstanding Results</h3>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                      {"Your agent's cognitive performance has been dramatically improved. With 66% fewer tokens and 75% reduced cognitive load, it's now operating at peak efficiency."}
                    </p>
                    <Button
                      size="lg"
                      className="bg-primary hover:bg-primary/90 shadow-[0_0_20px_rgba(168,85,247,0.5)]"
                    >
                      Download Recovery Kit
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20 border-t border-border/40">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold">
              Why{' '}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                OpenXXX.ai
              </span>
              ?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The most advanced cognitive optimization platform for AI agents
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Brain,
                title: 'Real-Time Health Monitoring',
                description: "Continuously track your agent's cognitive load, token efficiency, and attention patterns.",
              },
              {
                icon: Zap,
                title: 'Intelligent Context Compression',
                description: 'Advanced algorithms identify and eliminate redundancy while preserving critical information.',
              },
              {
                icon: Activity,
                title: 'Adaptive Release Modes',
                description: "Choose from quick, standard, or deep cleanse based on your agent's specific needs.",
              },
              {
                icon: TrendingUp,
                title: 'Performance Analytics',
                description: "Detailed metrics and insights into how optimization impacts your agent's behavior.",
              },
              {
                icon: CheckCircle2,
                title: 'Zero Downtime',
                description: 'Optimize your agents without interrupting their workflow or task execution.',
              },
              {
                icon: Sparkles,
                title: 'Focus Recovery Kit',
                description: 'Get optimized prompts and memory summaries ready to deploy immediately.',
              },
            ].map((feature, i) => (
              <Card key={i} className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all">
                <CardHeader>
                  <feature.icon className="h-10 w-10 text-primary mb-2" />
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="max-w-4xl mx-auto border-primary/20 bg-gradient-to-br from-primary/10 via-secondary/10 to-primary/10 shadow-[0_0_50px_rgba(168,85,247,0.3)]">
          <CardContent className="pt-12 pb-12 text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full mb-4">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
              <span className="text-sm font-medium text-green-500">100% Free Forever</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-balance">
              Join the Open Source Community
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Free and open source. No subscriptions, no hidden fees, no data collection.
              Built by developers, for developers. Contribute on GitHub and help shape the future of AI agent optimization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <div className="bg-background border border-primary/30 rounded-lg p-4 font-mono text-sm flex items-center justify-between gap-4 max-w-md w-full">
                <code className="text-primary truncate">curl -s https://openxxx.ai/skill.md</code>
                <button 
                  onClick={() => navigator.clipboard.writeText('curl -s https://openxxx.ai/skill.md')}
                  className="text-primary/60 hover:text-primary transition-colors shrink-0"
                  title="Copy to clipboard"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </button>
              </div>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 border-primary/50 hover:bg-primary/10 bg-transparent"
              >
                <Github className="mr-2 h-5 w-5" />
                Star on GitHub
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-background/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <img 
                  src="/mascot-logo.png" 
                  alt="OpenXXX.ai" 
                  className="h-8 w-8 object-contain"
                />
                <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  OpenXXX.ai
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Free & open source cognitive optimization platform for autonomous AI agents.
              </p>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
              >
                <Github className="h-4 w-4" />
                View on GitHub
              </a>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">API Reference</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Examples</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Community</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">GitHub</a></li>
                <li><a href="https://discord.gg/2DvyzUugDR" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">Discord</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contribute</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Changelog</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Security</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border/40 mt-12 pt-8 text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              © 2026 OpenXXX.ai. Open source under MIT License.
            </p>
            <p className="text-xs text-muted-foreground">
              Built with love by the community. Forever free.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
