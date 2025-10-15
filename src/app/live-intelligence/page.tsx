"use client"

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Camera, Radio, Plane, Mountain, Clock, Play, Pause, FastForward, Rewind, Maximize2, MapPin, Activity } from 'lucide-react';

export default function LiveIntelligencePage() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [selectedCamera, setSelectedCamera] = useState('CAM-001');

  const cameras = [
    { id: 'CAM-001', name: 'North Entrance', location: 'Kaziranga North', status: 'live', detections: 3 },
    { id: 'CAM-002', name: 'Central Corridor', location: 'Kaziranga Central', status: 'live', detections: 0 },
    { id: 'CAM-003', name: 'Tea Estate Border', location: 'Tea Garden Area', status: 'live', detections: 7 },
    { id: 'CAM-004', name: 'Village Periphery', location: 'Kohora Village', status: 'live', detections: 2 },
    { id: 'CAM-005', name: 'Water Body', location: 'Brahmaputra Bank', status: 'live', detections: 5 },
    { id: 'CAM-006', name: 'Forest Edge', location: 'Kaziranga South', status: 'offline', detections: 0 },
  ];

  const drones = [
    { id: 'DRONE-01', name: 'Aerial Unit Alpha', status: 'active', battery: 78, altitude: '120m', tracking: 'Herd Alpha' },
    { id: 'DRONE-02', name: 'Aerial Unit Beta', status: 'active', battery: 92, altitude: '150m', tracking: 'Lone Bull' },
    { id: 'DRONE-03', name: 'Aerial Unit Gamma', status: 'standby', battery: 100, altitude: '0m', tracking: 'None' },
  ];

  const detectionAnnotations = [
    { time: '18:24:33', confidence: 0.94, count: 3, behavior: 'Moving', direction: 'North-East' },
    { time: '18:19:12', confidence: 0.87, count: 3, behavior: 'Grazing', direction: 'Stationary' },
    { time: '18:12:45', confidence: 0.92, count: 3, behavior: 'Moving', direction: 'North' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Live Intelligence Center</h1>
          <p className="text-muted-foreground">Real-time monitoring and visual intelligence</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="default" className="animate-pulse">
            <div className="h-2 w-2 rounded-full bg-red-500 mr-2" />
            LIVE
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="cameras" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="cameras">
            <Camera className="h-4 w-4 mr-2" />
            Camera Feeds
          </TabsTrigger>
          <TabsTrigger value="drones">
            <Plane className="h-4 w-4 mr-2" />
            Drone Monitoring
          </TabsTrigger>
          <TabsTrigger value="3d-terrain">
            <Mountain className="h-4 w-4 mr-2" />
            3D Terrain
          </TabsTrigger>
          <TabsTrigger value="timelapse">
            <Clock className="h-4 w-4 mr-2" />
            Time-Lapse
          </TabsTrigger>
        </TabsList>

        <TabsContent value="cameras" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-3">
            {/* Main Feed */}
            <div className="lg:col-span-2 space-y-4">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <CardTitle>Primary Camera Feed</CardTitle>
                      <CardDescription>
                        {cameras.find(c => c.id === selectedCamera)?.name} - {cameras.find(c => c.id === selectedCamera)?.location}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="destructive" className="animate-pulse">LIVE</Badge>
                      <Button size="icon" variant="outline">
                        <Maximize2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="aspect-video bg-muted rounded-lg relative overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800&q=80" 
                      alt="Live camera feed"
                      className="object-cover w-full h-full"
                    />
                    {/* AI Detection Overlays */}
                    <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
                      <div className="space-y-2">
                        <Badge className="bg-black/70 text-white">
                          <Camera className="h-3 w-3 mr-1" />
                          {selectedCamera}
                        </Badge>
                        <div className="bg-black/70 text-white px-3 py-1 rounded text-xs">
                          {new Date().toLocaleTimeString()}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Badge className="bg-green-500">
                          <Activity className="h-3 w-3 mr-1" />
                          3 Elephants Detected
                        </Badge>
                        <Badge className="bg-blue-500">
                          Confidence: 94.2%
                        </Badge>
                      </div>
                    </div>
                    
                    {/* Detection Boxes */}
                    <div className="absolute top-1/4 left-1/4 w-32 h-40 border-2 border-green-500 rounded">
                      <div className="bg-green-500 text-white text-xs px-2 py-0.5 absolute -top-6">
                        Elephant #1 (94%)
                      </div>
                    </div>
                    <div className="absolute top-1/3 right-1/3 w-28 h-36 border-2 border-green-500 rounded">
                      <div className="bg-green-500 text-white text-xs px-2 py-0.5 absolute -top-6">
                        Elephant #2 (91%)
                      </div>
                    </div>

                    {/* Timestamp and Info Bar */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                      <div className="flex items-center justify-between text-white text-sm">
                        <div className="flex items-center gap-4">
                          <span>Frame: 1847</span>
                          <span>•</span>
                          <span>FPS: 30</span>
                          <span>•</span>
                          <span>Resolution: 1920x1080</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button size="icon" variant="ghost" className="h-8 w-8">
                            <Play className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {cameras.filter(c => c.id !== selectedCamera).slice(0, 4).map((cam) => (
                      <button
                        key={cam.id}
                        onClick={() => setSelectedCamera(cam.id)}
                        className="aspect-video bg-muted rounded overflow-hidden relative hover:ring-2 ring-primary transition-all"
                      >
                        <img 
                          src="https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=200&q=80" 
                          alt={cam.name}
                          className="object-cover w-full h-full"
                        />
                        <div className="absolute top-1 left-1">
                          <Badge variant="secondary" className="text-xs">
                            {cam.id}
                          </Badge>
                        </div>
                        {cam.detections > 0 && (
                          <div className="absolute top-1 right-1">
                            <Badge variant="destructive" className="text-xs">
                              {cam.detections}
                            </Badge>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Detection Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {detectionAnnotations.map((detection, index) => (
                      <div key={index} className="flex items-center gap-4 p-3 border rounded-lg">
                        <div className="text-center">
                          <div className="text-lg font-bold">{detection.time}</div>
                          <div className="text-xs text-muted-foreground">Timestamp</div>
                        </div>
                        <div className="flex-1 grid grid-cols-4 gap-4 text-sm">
                          <div>
                            <div className="text-muted-foreground text-xs">Confidence</div>
                            <div className="font-medium">{(detection.confidence * 100).toFixed(1)}%</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground text-xs">Count</div>
                            <div className="font-medium">{detection.count} elephants</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground text-xs">Behavior</div>
                            <div className="font-medium">{detection.behavior}</div>
                          </div>
                          <div>
                            <div className="text-muted-foreground text-xs">Direction</div>
                            <div className="font-medium">{detection.direction}</div>
                          </div>
                        </div>
                        <Button size="sm" variant="outline">Review</Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">All Camera Feeds</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {cameras.map((cam) => (
                      <button
                        key={cam.id}
                        onClick={() => setSelectedCamera(cam.id)}
                        className={`w-full p-3 border rounded-lg text-left transition-all ${
                          selectedCamera === cam.id ? 'border-primary bg-primary/5' : 'hover:bg-muted'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="font-medium text-sm">{cam.name}</div>
                            <div className="text-xs text-muted-foreground flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {cam.location}
                            </div>
                          </div>
                          <Badge variant={cam.status === 'live' ? 'default' : 'secondary'} className="text-xs">
                            {cam.status}
                          </Badge>
                        </div>
                        {cam.detections > 0 && (
                          <Badge variant="destructive" className="text-xs">
                            {cam.detections} Active Detection{cam.detections > 1 ? 's' : ''}
                          </Badge>
                        )}
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Detection Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Confidence Threshold</span>
                      <span className="font-medium">70%</span>
                    </div>
                    <Slider defaultValue={[70]} max={100} step={5} />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Detection Sensitivity</span>
                      <span className="font-medium">High</span>
                    </div>
                    <Select defaultValue="high">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button className="w-full" size="sm">Apply Settings</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="drones" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {drones.map((drone) => (
              <Card key={drone.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-base flex items-center gap-2">
                        <Plane className="h-4 w-4" />
                        {drone.name}
                      </CardTitle>
                      <CardDescription>{drone.id}</CardDescription>
                    </div>
                    <Badge variant={drone.status === 'active' ? 'default' : 'secondary'}>
                      {drone.status.toUpperCase()}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="aspect-video bg-muted rounded-lg relative overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?w=400&q=80" 
                      alt="Drone view"
                      className="object-cover w-full h-full"
                    />
                    {drone.status === 'active' && (
                      <div className="absolute top-2 left-2">
                        <Badge className="bg-red-500 animate-pulse">LIVE</Badge>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Battery Level</span>
                      <span className="font-medium">{drone.battery}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${
                          drone.battery > 70 ? 'bg-green-500' :
                          drone.battery > 30 ? 'bg-yellow-500' :
                          'bg-red-500'
                        }`}
                        style={{ width: `${drone.battery}%` }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-muted-foreground text-xs">Altitude</div>
                      <div className="font-medium">{drone.altitude}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground text-xs">Tracking</div>
                      <div className="font-medium">{drone.tracking}</div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {drone.status === 'active' ? (
                      <>
                        <Button size="sm" variant="outline" className="flex-1">
                          <Pause className="h-3 w-3 mr-1" />
                          Land
                        </Button>
                        <Button size="sm" className="flex-1">View Feed</Button>
                      </>
                    ) : (
                      <Button size="sm" className="w-full">
                        <Play className="h-3 w-3 mr-1" />
                        Deploy Drone
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Drone Flight Plan</CardTitle>
              <CardDescription>Automated patrol routes and tracking assignments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-muted rounded-lg relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-950 dark:to-blue-950">
                  {/* Simulated map */}
                  <div className="absolute top-1/4 left-1/4 w-64 h-48 border-2 border-dashed border-primary rounded-lg">
                    <div className="absolute -top-6 left-0 bg-primary text-primary-foreground text-xs px-2 py-1 rounded">
                      Zone A - Active Patrol
                    </div>
                  </div>
                  <div className="absolute bottom-1/4 right-1/4 w-48 h-36 border-2 border-dashed border-yellow-500 rounded-lg">
                    <div className="absolute -top-6 left-0 bg-yellow-500 text-white text-xs px-2 py-1 rounded">
                      Zone B - Scheduled
                    </div>
                  </div>
                  {/* Drone markers */}
                  <div className="absolute top-1/3 left-1/3 text-primary">
                    <Plane className="h-6 w-6 animate-pulse" />
                  </div>
                  <div className="absolute bottom-1/3 right-1/3 text-yellow-500">
                    <Plane className="h-6 w-6 animate-pulse" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="3d-terrain" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>3D Terrain Visualization</CardTitle>
                  <CardDescription>Interactive topographic map with real-time elephant movements</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <MapPin className="h-4 w-4 mr-2" />
                    Layers
                  </Button>
                  <Button variant="outline" size="sm">
                    <Maximize2 className="h-4 w-4 mr-2" />
                    Fullscreen
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-gradient-to-b from-sky-200 to-green-200 dark:from-sky-900 dark:to-green-900 rounded-lg relative overflow-hidden">
                {/* 3D Terrain Simulation */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <Mountain className="h-16 w-16 mx-auto text-muted-foreground" />
                    <div>
                      <h3 className="font-semibold text-lg mb-2">3D Terrain Mapping</h3>
                      <p className="text-sm text-muted-foreground max-w-md">
                        Real-time 3D visualization showing elevation, vegetation density, and elephant movement paths
                      </p>
                    </div>
                  </div>
                </div>

                {/* Control overlays */}
                <div className="absolute top-4 left-4 space-y-2">
                  <Button size="sm" variant="secondary">Reset View</Button>
                  <div className="bg-background/90 p-2 rounded-lg space-y-1 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full" />
                      <span>High Risk Zone</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full" />
                      <span>Water Sources</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full" />
                      <span>Elephant Location</span>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 right-4 bg-background/90 p-3 rounded-lg">
                  <div className="grid grid-cols-4 gap-4 text-xs">
                    <div>
                      <div className="text-muted-foreground">Elevation Range</div>
                      <div className="font-medium">45m - 280m</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Area Coverage</div>
                      <div className="font-medium">127 km²</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Active Herds</div>
                      <div className="font-medium">3 groups</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Last Updated</div>
                      <div className="font-medium">Live</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Movement Corridors</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-full h-2 bg-gradient-to-r from-green-500 to-blue-500 rounded" />
                    <span className="text-xs text-muted-foreground whitespace-nowrap">High Traffic</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Frequently used paths based on 6 months of tracking data
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Vegetation Density</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-full h-2 bg-gradient-to-r from-yellow-300 to-green-700 rounded" />
                    <span className="text-xs text-muted-foreground whitespace-nowrap">Dense Forest</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Satellite-derived vegetation analysis for habitat assessment
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Human Settlements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="flex gap-1 w-full">
                      <div className="w-1/3 h-2 bg-red-500 rounded" />
                      <div className="w-1/3 h-2 bg-orange-500 rounded" />
                      <div className="w-1/3 h-2 bg-yellow-500 rounded" />
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">Buffer Zones</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Population density and conflict risk areas
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="timelapse" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>24-Hour Time-Lapse Playback</CardTitle>
                  <CardDescription>Review elephant activity patterns over time</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Select defaultValue="24h">
                    <SelectTrigger className="w-[140px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1h">Last 1 Hour</SelectItem>
                      <SelectItem value="6h">Last 6 Hours</SelectItem>
                      <SelectItem value="24h">Last 24 Hours</SelectItem>
                      <SelectItem value="7d">Last 7 Days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="aspect-video bg-muted rounded-lg relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800&q=80" 
                  alt="Time-lapse view"
                  className="object-cover w-full h-full"
                />
                
                {/* Time overlay */}
                <div className="absolute top-4 left-4 bg-black/70 text-white px-4 py-2 rounded-lg">
                  <div className="text-2xl font-bold">18:24:33</div>
                  <div className="text-xs text-gray-300">October 12, 2025</div>
                </div>

                {/* Detection counter */}
                <div className="absolute top-4 right-4 bg-black/70 text-white px-4 py-2 rounded-lg text-center">
                  <div className="text-2xl font-bold">142</div>
                  <div className="text-xs text-gray-300">Total Detections</div>
                </div>

                {/* Playback controls */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4">
                  <div className="space-y-3">
                    {/* Timeline */}
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-white">00:00</span>
                      <Slider 
                        defaultValue={[75]} 
                        max={100} 
                        step={1} 
                        className="flex-1"
                      />
                      <span className="text-xs text-white">24:00</span>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button size="icon" variant="ghost" className="h-8 w-8 text-white hover:text-white hover:bg-white/20">
                          <Rewind className="h-4 w-4" />
                        </Button>
                        <Button 
                          size="icon" 
                          variant="ghost" 
                          className="h-10 w-10 text-white hover:text-white hover:bg-white/20"
                          onClick={() => setIsPlaying(!isPlaying)}
                        >
                          {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                        </Button>
                        <Button size="icon" variant="ghost" className="h-8 w-8 text-white hover:text-white hover:bg-white/20">
                          <FastForward className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs text-white">Speed:</span>
                        <Select value={playbackSpeed.toString()} onValueChange={(v) => setPlaybackSpeed(Number(v))}>
                          <SelectTrigger className="w-[100px] h-8 text-white border-white/20">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="0.5">0.5x</SelectItem>
                            <SelectItem value="1">1x</SelectItem>
                            <SelectItem value="2">2x</SelectItem>
                            <SelectItem value="5">5x</SelectItem>
                            <SelectItem value="10">10x</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <Button size="icon" variant="ghost" className="h-8 w-8 text-white hover:text-white hover:bg-white/20">
                        <Maximize2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Activity Timeline</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {[
                        { time: '06:00 - 08:00', activity: 'High Activity', detections: 34, color: 'bg-red-500' },
                        { time: '08:00 - 12:00', activity: 'Low Activity', detections: 8, color: 'bg-green-500' },
                        { time: '12:00 - 16:00', activity: 'Moderate Activity', detections: 22, color: 'bg-yellow-500' },
                        { time: '16:00 - 20:00', activity: 'High Activity', detections: 48, color: 'bg-red-500' },
                        { time: '20:00 - 00:00', activity: 'Moderate Activity', detections: 30, color: 'bg-yellow-500' },
                      ].map((period, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div className="text-xs text-muted-foreground w-24">{period.time}</div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <div className={`h-2 rounded flex-1 ${period.color}`} style={{ width: `${(period.detections / 50) * 100}%` }} />
                              <span className="text-xs font-medium">{period.detections}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Pattern Insights</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-start gap-2 text-sm">
                        <Activity className="h-4 w-4 text-primary mt-0.5" />
                        <div>
                          <p className="font-medium">Peak Activity Windows</p>
                          <p className="text-xs text-muted-foreground">Morning (6-8 AM) and Evening (4-8 PM)</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2 text-sm">
                        <MapPin className="h-4 w-4 text-primary mt-0.5" />
                        <div>
                          <p className="font-medium">Frequent Zones</p>
                          <p className="text-xs text-muted-foreground">North Entrance, Tea Estate Border</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2 text-sm">
                        <Clock className="h-4 w-4 text-primary mt-0.5" />
                        <div>
                          <p className="font-medium">Average Duration</p>
                          <p className="text-xs text-muted-foreground">Elephants spend 2-4 hours per location</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}