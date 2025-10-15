"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { MapPin, TrendingUp, Activity, Navigation, Clock, Gauge } from 'lucide-react';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

// Dynamic import to avoid SSR issues with Leaflet
const MapView = dynamic(() => import('@/components/MapView'), { ssr: false });

interface Detection {
  id: string;
  lat: number;
  lng: number;
  timestamp: string;
  confidence: number;
  status: 'active' | 'moving' | 'cleared';
}

export default function LiveMapsPage() {
  const [detections, setDetections] = useState<Detection[]>([
    { id: 'E1', lat: 26.5774, lng: 93.1711, timestamp: '2 min ago', confidence: 0.92, status: 'active' },
    { id: 'E2', lat: 26.5850, lng: 93.1800, timestamp: '5 min ago', confidence: 0.88, status: 'moving' },
    { id: 'E3', lat: 26.5700, lng: 93.1650, timestamp: '12 min ago', confidence: 0.85, status: 'moving' },
    { id: 'E4', lat: 26.5820, lng: 93.1750, timestamp: '18 min ago', confidence: 0.79, status: 'cleared' },
    { id: 'E5', lat: 26.5680, lng: 93.1720, timestamp: '25 min ago', confidence: 0.91, status: 'cleared' },
  ]);

  const activeDetections = detections.filter(d => d.status === 'active').length;
  const movingDetections = detections.filter(d => d.status === 'moving').length;

  const heatmapData = [
    { zone: 'North Corridor', activity: 85, detections: 12 },
    { zone: 'Central Zone', activity: 62, detections: 8 },
    { zone: 'South Border', activity: 45, detections: 5 },
    { zone: 'East Boundary', activity: 28, detections: 3 },
  ];

  const movements = [
    { 
      id: 'M1', 
      name: 'Herd Alpha', 
      size: 8, 
      direction: 'North → Central', 
      speed: '2.3 km/h',
      lastSeen: '3 min ago'
    },
    { 
      id: 'M2', 
      name: 'Lone Bull', 
      size: 1, 
      direction: 'Central → East', 
      speed: '1.8 km/h',
      lastSeen: '7 min ago'
    },
    { 
      id: 'M3', 
      name: 'Herd Beta', 
      size: 5, 
      direction: 'South → Central', 
      speed: '1.5 km/h',
      lastSeen: '15 min ago'
    },
  ];

  return (
    <div className="space-y-6 pt-6 pb-8 px-4 md:px-6">
      {/* Header Section */}
      <div className="space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Live Maps</h1>
        <p className="text-muted-foreground text-sm md:text-base">Real-time elephant detection and movement tracking across monitoring zones</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <Card className="border-l-4 border-l-destructive">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Detections</CardTitle>
            <div className="p-2 rounded-full bg-destructive/10">
              <MapPin className="h-4 w-4 text-destructive" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{activeDetections}</div>
            <p className="text-xs text-muted-foreground mt-1">Currently detected elephants</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Moving Groups</CardTitle>
            <div className="p-2 rounded-full bg-orange-500/10">
              <Navigation className="h-4 w-4 text-orange-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{movingDetections}</div>
            <p className="text-xs text-muted-foreground mt-1">Groups in transit</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Today</CardTitle>
            <div className="p-2 rounded-full bg-blue-500/10">
              <TrendingUp className="h-4 w-4 text-blue-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">23</div>
            <p className="text-xs text-muted-foreground mt-1">Detections in last 24h</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Coverage Area</CardTitle>
            <div className="p-2 rounded-full bg-green-500/10">
              <Activity className="h-4 w-4 text-green-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">45 km²</div>
            <p className="text-xs text-muted-foreground mt-1">Active monitoring zone</p>
          </CardContent>
        </Card>
      </div>

      {/* Map Tabs Section */}
      <Tabs defaultValue="live" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto">
          <TabsTrigger value="live" className="text-xs sm:text-sm gap-2">
            <MapPin className="h-4 w-4" />
            Live Tracking
          </TabsTrigger>
          <TabsTrigger value="heatmap" className="text-xs sm:text-sm gap-2">
            <Activity className="h-4 w-4" />
            Heatmap
          </TabsTrigger>
          <TabsTrigger value="trends" className="text-xs sm:text-sm gap-2">
            <TrendingUp className="h-4 w-4" />
            Trends
          </TabsTrigger>
          <TabsTrigger value="patterns" className="text-xs sm:text-sm gap-2">
            <Navigation className="h-4 w-4" />
            Patterns
          </TabsTrigger>
        </TabsList>

        <TabsContent value="live" className="space-y-6">
          <Card className="overflow-hidden">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-xl md:text-2xl">Real-Time Detection Map</CardTitle>
                  <CardDescription className="mt-1">Live elephant locations with pin markers and status updates</CardDescription>
                </div>
                <Badge variant="outline" className="gap-1.5">
                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  Live
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0 sm:p-6 sm:pt-0">
              <div className="h-[400px] md:h-[500px] lg:h-[600px] rounded-lg overflow-hidden border">
                <MapView detections={detections} mode="live" />
              </div>
              
              {/* Detection Cards */}
              <div className="mt-6 sm:mt-8 px-6 sm:px-0 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-base md:text-lg">Active Detections</h4>
                  <Badge variant="secondary">{detections.filter(d => d.status !== 'cleared').length} Active</Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {detections.filter(d => d.status !== 'cleared').map((detection) => (
                    <Card key={detection.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-2">
                            <div className={`p-2 rounded-full ${detection.status === 'active' ? 'bg-destructive/10' : 'bg-orange-500/10'}`}>
                              <MapPin className={`h-4 w-4 ${detection.status === 'active' ? 'text-destructive' : 'text-orange-500'}`} />
                            </div>
                            <div>
                              <span className="font-semibold text-lg">{detection.id}</span>
                              <p className="text-xs text-muted-foreground">Detection ID</p>
                            </div>
                          </div>
                          <Badge variant={detection.status === 'active' ? 'destructive' : 'secondary'} className="capitalize">
                            {detection.status}
                          </Badge>
                        </div>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground flex items-center gap-1.5">
                              <Gauge className="h-3.5 w-3.5" />
                              Confidence
                            </span>
                            <span className="font-semibold">{(detection.confidence * 100).toFixed(0)}%</span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground flex items-center gap-1.5">
                              <Clock className="h-3.5 w-3.5" />
                              Last Seen
                            </span>
                            <span className="font-semibold">{detection.timestamp}</span>
                          </div>
                          <div className="pt-2 border-t">
                            <span className="text-xs text-muted-foreground">GPS Coordinates</span>
                            <p className="font-mono text-xs font-medium mt-1">{detection.lat.toFixed(4)}, {detection.lng.toFixed(4)}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="heatmap" className="space-y-6">
          <Card className="overflow-hidden">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl md:text-2xl">Detection Heatmap</CardTitle>
              <CardDescription>Activity intensity across all monitoring zones</CardDescription>
            </CardHeader>
            <CardContent className="p-0 sm:p-6 sm:pt-0">
              <div className="h-[400px] md:h-[500px] lg:h-[600px] rounded-lg overflow-hidden border">
                <MapView detections={detections} mode="heatmap" />
              </div>
              
              {/* Zone Activity Cards */}
              <div className="mt-6 sm:mt-8 px-6 sm:px-0 space-y-4">
                <h4 className="font-semibold text-base md:text-lg">Zone Activity Levels</h4>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {heatmapData.map((zone) => (
                    <Card key={zone.zone} className="hover:shadow-md transition-shadow">
                      <CardContent className="pt-6">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-base">{zone.zone}</span>
                            <Badge 
                              variant={zone.activity > 70 ? 'destructive' : zone.activity > 50 ? 'default' : 'secondary'}
                              className="text-xs"
                            >
                              {zone.activity}% Active
                            </Badge>
                          </div>
                          <div className="space-y-2">
                            <div className="h-3 bg-muted rounded-full overflow-hidden">
                              <div 
                                className={`h-full transition-all duration-500 ${
                                  zone.activity > 70 ? 'bg-gradient-to-r from-red-500 to-red-600' : 
                                  zone.activity > 50 ? 'bg-gradient-to-r from-orange-500 to-orange-600' : 
                                  'bg-gradient-to-r from-green-500 to-green-600'
                                }`}
                                style={{ width: `${zone.activity}%` }}
                              />
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">{zone.detections} detections</span>
                              <span className="text-muted-foreground">Last hour</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl md:text-2xl">Detection Trends</CardTitle>
              <CardDescription>Hourly detection patterns and frequencies over the last 12 hours</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {Array.from({ length: 12 }, (_, i) => {
                const hour = new Date().getHours() - i;
                const detectionCount = Math.floor(Math.random() * 8) + 1;
                const normalizedHour = hour >= 0 ? hour : 24 + hour;
                const nextHour = normalizedHour + 1 > 24 ? normalizedHour + 1 - 24 : normalizedHour + 1;
                
                return (
                  <div key={i} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        {normalizedHour.toString().padStart(2, '0')}:00 - {nextHour.toString().padStart(2, '0')}:00
                      </span>
                      <span className="text-muted-foreground font-semibold">{detectionCount} detections</span>
                    </div>
                    <div className="h-8 bg-muted rounded-lg overflow-hidden relative">
                      <div 
                        className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition-all duration-500"
                        style={{ width: `${(detectionCount / 10) * 100}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="patterns" className="space-y-6">
          <Card className="overflow-hidden">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl md:text-2xl">Movement Patterns</CardTitle>
              <CardDescription>Tracked elephant groups and their migration trajectories</CardDescription>
            </CardHeader>
            <CardContent className="p-0 sm:p-6 sm:pt-0">
              <div className="h-[400px] md:h-[500px] lg:h-[600px] rounded-lg overflow-hidden border mb-6">
                <MapView detections={detections} mode="patterns" />
              </div>
              
              {/* Movement Groups */}
              <div className="px-6 sm:px-0 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-base md:text-lg">Active Movement Groups</h4>
                  <Badge variant="secondary">{movements.length} Groups</Badge>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {movements.map((movement) => (
                    <Card key={movement.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h5 className="font-semibold text-lg">{movement.name}</h5>
                            <p className="text-sm text-muted-foreground mt-0.5">
                              Group of {movement.size} elephant{movement.size > 1 ? 's' : ''}
                            </p>
                          </div>
                          <Badge variant="outline" className="gap-1.5">
                            <Clock className="h-3 w-3" />
                            {movement.lastSeen}
                          </Badge>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t">
                          <div className="space-y-1">
                            <span className="text-xs text-muted-foreground">Direction</span>
                            <p className="font-semibold flex items-center gap-2">
                              <Navigation className="h-4 w-4 text-primary" />
                              {movement.direction}
                            </p>
                          </div>
                          <div className="space-y-1">
                            <span className="text-xs text-muted-foreground">Speed</span>
                            <p className="font-semibold flex items-center gap-2">
                              <Gauge className="h-4 w-4 text-primary" />
                              {movement.speed}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}