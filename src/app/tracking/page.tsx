"use client"

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, Users, Activity, MapPin, Clock, TrendingUp, Camera, AlertTriangle, Heart } from 'lucide-react';

export default function TrackingPage() {
  const [selectedElephant, setSelectedElephant] = useState('E-001');

  const elephants = [
    {
      id: 'E-001',
      name: 'Raja',
      gender: 'Male',
      age: '35 years',
      type: 'Bull',
      status: 'active',
      lastSeen: '2 hours ago',
      location: 'Kaziranga North',
      behavior: 'Calm',
      trackingDays: 847,
      photo: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=400&q=80'
    },
    {
      id: 'E-002',
      name: 'Lakshmi',
      gender: 'Female',
      age: '28 years',
      type: 'Matriarch',
      status: 'active',
      lastSeen: '1 hour ago',
      location: 'Central Corridor',
      behavior: 'Protective',
      trackingDays: 923,
      photo: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?w=400&q=80'
    },
    {
      id: 'E-003',
      name: 'Bahadur',
      gender: 'Male',
      age: '42 years',
      type: 'Bull',
      status: 'active',
      lastSeen: '30 minutes ago',
      location: 'Tea Estate Border',
      behavior: 'Aggressive',
      trackingDays: 1205,
      photo: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=400&q=80'
    },
    {
      id: 'E-004',
      name: 'Sita',
      gender: 'Female',
      age: '22 years',
      type: 'Adult Female',
      status: 'active',
      lastSeen: '4 hours ago',
      location: 'South Forest',
      behavior: 'Calm',
      trackingDays: 654,
      photo: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?w=400&q=80'
    },
    {
      id: 'E-005',
      name: 'Ganesh',
      gender: 'Male',
      age: '15 years',
      type: 'Young Bull',
      status: 'monitoring',
      lastSeen: '6 hours ago',
      location: 'East Boundary',
      behavior: 'Playful',
      trackingDays: 412,
      photo: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=400&q=80'
    },
  ];

  const herds = [
    {
      id: 'HERD-A',
      name: 'Lakshmi Family',
      matriarch: 'E-002 (Lakshmi)',
      members: 8,
      calves: 2,
      location: 'Central Corridor',
      status: 'stable',
      territory: '12 km²',
      lastSeen: '1 hour ago'
    },
    {
      id: 'HERD-B',
      name: 'Northern Herd',
      matriarch: 'E-007 (Durga)',
      members: 12,
      calves: 4,
      location: 'Kaziranga North',
      status: 'migrating',
      territory: '18 km²',
      lastSeen: '3 hours ago'
    },
    {
      id: 'HERD-C',
      name: 'Forest Edge Group',
      matriarch: 'E-011 (Parvati)',
      members: 6,
      calves: 1,
      location: 'South Forest Edge',
      status: 'stable',
      territory: '8 km²',
      lastSeen: '5 hours ago'
    },
  ];

  const selectedElephantData = elephants.find(e => e.id === selectedElephant);

  const behaviorHistory = [
    { date: 'Oct 12, 18:30', behavior: 'Calm', activity: 'Grazing near water source', confidence: 94 },
    { date: 'Oct 12, 12:15', behavior: 'Calm', activity: 'Resting under tree cover', confidence: 89 },
    { date: 'Oct 11, 22:45', behavior: 'Alert', activity: 'Moving through corridor', confidence: 87 },
    { date: 'Oct 11, 18:20', behavior: 'Calm', activity: 'Feeding in grassland', confidence: 92 },
    { date: 'Oct 11, 14:10', behavior: 'Protective', activity: 'With calf, bathing', confidence: 91 },
  ];

  const movementHistory = [
    { time: '18:30', location: 'Kaziranga North (Sector 4)', distance: '2.3 km', duration: '45 min' },
    { time: '17:45', location: 'North Corridor (Junction)', distance: '1.8 km', duration: '30 min' },
    { time: '17:15', location: 'Central Grassland', distance: '3.1 km', duration: '1h 15min' },
    { time: '16:00', location: 'Water Body Alpha', distance: '0.5 km', duration: '20 min' },
  ];

  const healthMetrics = {
    overallHealth: 'Good',
    lastCheckup: '15 days ago',
    weight: '4800 kg',
    height: '2.8 m',
    injuries: 'None',
    concerns: 'None',
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'default';
      case 'monitoring': return 'secondary';
      case 'concern': return 'destructive';
      default: return 'outline';
    }
  };

  const getBehaviorColor = (behavior: string) => {
    switch (behavior.toLowerCase()) {
      case 'calm': return 'text-green-500';
      case 'alert': return 'text-yellow-500';
      case 'aggressive': return 'text-red-500';
      case 'protective': return 'text-blue-500';
      case 'playful': return 'text-purple-500';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Elephant Tracking System</h1>
          <p className="text-muted-foreground">Individual identification and behavioral analysis</p>
        </div>
        <Button>
          <User className="mr-2 h-4 w-4" />
          Register New Elephant
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tracked Elephants</CardTitle>
            <User className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{elephants.length}</div>
            <p className="text-xs text-muted-foreground">Individual profiles</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Herds</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{herds.length}</div>
            <p className="text-xs text-muted-foreground">Family groups</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Members</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{herds.reduce((sum, h) => sum + h.members, 0)}</div>
            <p className="text-xs text-muted-foreground">Across all herds</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Track Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">768</div>
            <p className="text-xs text-muted-foreground">Days per elephant</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="individuals" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="individuals">Individual Profiles</TabsTrigger>
          <TabsTrigger value="herds">Family Herds</TabsTrigger>
          <TabsTrigger value="behavior">Behavior Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="individuals" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-3">
            {/* Sidebar - List of elephants */}
            <div className="lg:col-span-1 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">All Elephants</CardTitle>
                  <div className="pt-2">
                    <Input placeholder="Search by name or ID..." />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {elephants.map((elephant) => (
                      <button
                        key={elephant.id}
                        onClick={() => setSelectedElephant(elephant.id)}
                        className={`w-full p-3 border rounded-lg text-left transition-all ${
                          selectedElephant === elephant.id ? 'border-primary bg-primary/5' : 'hover:bg-muted'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage src={elephant.photo} />
                            <AvatarFallback>{elephant.name[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <p className="font-medium text-sm truncate">{elephant.name}</p>
                              <Badge variant={getStatusColor(elephant.status) as any} className="text-xs">
                                {elephant.status}
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">{elephant.id} • {elephant.type}</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main content - Selected elephant details */}
            <div className="lg:col-span-2 space-y-4">
              {selectedElephantData && (
                <>
                  <Card>
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <Avatar className="h-20 w-20">
                          <AvatarImage src={selectedElephantData.photo} />
                          <AvatarFallback className="text-2xl">{selectedElephantData.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <CardTitle className="text-2xl">{selectedElephantData.name}</CardTitle>
                              <CardDescription className="flex items-center gap-2 mt-1">
                                {selectedElephantData.id} • {selectedElephantData.gender} • {selectedElephantData.age}
                              </CardDescription>
                            </div>
                            <Badge variant={getStatusColor(selectedElephantData.status) as any} className="text-sm">
                              {selectedElephantData.status.toUpperCase()}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-2 gap-4 mt-4">
                            <div className="flex items-center gap-2 text-sm">
                              <MapPin className="h-4 w-4 text-muted-foreground" />
                              <span>{selectedElephantData.location}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <Clock className="h-4 w-4 text-muted-foreground" />
                              <span>Last seen: {selectedElephantData.lastSeen}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <Activity className={`h-4 w-4 ${getBehaviorColor(selectedElephantData.behavior)}`} />
                              <span>Behavior: {selectedElephantData.behavior}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <TrendingUp className="h-4 w-4 text-muted-foreground" />
                              <span>Tracked: {selectedElephantData.trackingDays} days</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex gap-2">
                        <Button className="flex-1">
                          <MapPin className="mr-2 h-4 w-4" />
                          Track Live
                        </Button>
                        <Button variant="outline" className="flex-1">
                          <Camera className="mr-2 h-4 w-4" />
                          View Photos
                        </Button>
                        <Button variant="outline" className="flex-1">Edit Profile</Button>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Health Metrics</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Overall Health</p>
                          <p className="font-semibold flex items-center gap-2">
                            <Heart className="h-4 w-4 text-green-500" />
                            {healthMetrics.overallHealth}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Weight (Est.)</p>
                          <p className="font-semibold">{healthMetrics.weight}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Height</p>
                          <p className="font-semibold">{healthMetrics.height}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Last Checkup</p>
                          <p className="font-semibold">{healthMetrics.lastCheckup}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Known Injuries</p>
                          <p className="font-semibold">{healthMetrics.injuries}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Health Concerns</p>
                          <p className="font-semibold">{healthMetrics.concerns}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Movement History</CardTitle>
                      <CardDescription>Recent location tracking (Last 24 hours)</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {movementHistory.map((move, index) => (
                          <div key={index} className="flex items-center gap-4 p-3 border rounded-lg">
                            <div className="text-center min-w-[60px]">
                              <div className="font-bold">{move.time}</div>
                              <div className="text-xs text-muted-foreground">Today</div>
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <MapPin className="h-4 w-4 text-primary" />
                                <span className="font-medium text-sm">{move.location}</span>
                              </div>
                              <div className="flex gap-4 text-xs text-muted-foreground">
                                <span>Distance: {move.distance}</span>
                                <span>•</span>
                                <span>Duration: {move.duration}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Behavioral Observations</CardTitle>
                      <CardDescription>AI-analyzed behavior patterns</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {behaviorHistory.map((record, index) => (
                          <div key={index} className="p-3 border rounded-lg">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline" className={getBehaviorColor(record.behavior)}>
                                    {record.behavior}
                                  </Badge>
                                  <span className="text-xs text-muted-foreground">{record.date}</span>
                                </div>
                                <p className="text-sm mt-1">{record.activity}</p>
                              </div>
                              <Badge variant="secondary" className="text-xs">
                                {record.confidence}%
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="herds" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Family Herd Map</CardTitle>
              <CardDescription>Visual representation of elephant family relationships</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-950 dark:to-blue-950 rounded-lg relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  {/* Simulated herd visualization */}
                  <div className="relative w-full h-full">
                    {/* Herd A */}
                    <div className="absolute top-1/4 left-1/4 space-y-2">
                      <div className="bg-background p-4 rounded-lg border-2 border-primary shadow-lg">
                        <p className="font-bold text-sm mb-1">Lakshmi Family (Herd A)</p>
                        <p className="text-xs text-muted-foreground">8 members • Central Corridor</p>
                        <div className="flex gap-1 mt-2">
                          {Array.from({ length: 8 }).map((_, i) => (
                            <div key={i} className="w-3 h-3 rounded-full bg-primary" />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Herd B */}
                    <div className="absolute top-1/4 right-1/4 space-y-2">
                      <div className="bg-background p-4 rounded-lg border-2 border-blue-500 shadow-lg">
                        <p className="font-bold text-sm mb-1">Northern Herd (Herd B)</p>
                        <p className="text-xs text-muted-foreground">12 members • Kaziranga North</p>
                        <div className="flex gap-1 mt-2 flex-wrap max-w-[120px]">
                          {Array.from({ length: 12 }).map((_, i) => (
                            <div key={i} className="w-3 h-3 rounded-full bg-blue-500" />
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Herd C */}
                    <div className="absolute bottom-1/4 left-1/2 transform -translate-x-1/2 space-y-2">
                      <div className="bg-background p-4 rounded-lg border-2 border-green-500 shadow-lg">
                        <p className="font-bold text-sm mb-1">Forest Edge Group (Herd C)</p>
                        <p className="text-xs text-muted-foreground">6 members • South Forest</p>
                        <div className="flex gap-1 mt-2">
                          {Array.from({ length: 6 }).map((_, i) => (
                            <div key={i} className="w-3 h-3 rounded-full bg-green-500" />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {herds.map((herd) => (
              <Card key={herd.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-base">{herd.name}</CardTitle>
                      <CardDescription>{herd.id}</CardDescription>
                    </div>
                    <Badge variant={herd.status === 'stable' ? 'default' : 'secondary'}>
                      {herd.status.toUpperCase()}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Matriarch</span>
                      <span className="font-medium">{herd.matriarch}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Total Members</span>
                      <span className="font-medium">{herd.members}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Calves</span>
                      <span className="font-medium">{herd.calves}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Territory</span>
                      <span className="font-medium">{herd.territory}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t">
                    <div className="flex items-center gap-2 text-sm mb-1">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span className="font-medium">{herd.location}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Last seen: {herd.lastSeen}</p>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1">View Members</Button>
                    <Button size="sm" variant="outline" className="flex-1">Track Herd</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Herd Composition Analysis</CardTitle>
              <CardDescription>Age and gender distribution across all herds</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Adult Females</span>
                    <span className="text-2xl font-bold">12</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-pink-500" style={{ width: '46%' }} />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">46% of total</p>
                </div>

                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Adult Males</span>
                    <span className="text-2xl font-bold">7</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500" style={{ width: '27%' }} />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">27% of total</p>
                </div>

                <div className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Calves</span>
                    <span className="text-2xl font-bold">7</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full bg-yellow-500" style={{ width: '27%' }} />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">27% of total</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="behavior" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Behavior Classification Overview</CardTitle>
              <CardDescription>AI-powered behavioral analysis across all tracked elephants</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-5">
                {[
                  { behavior: 'Calm', count: 45, percentage: 65, color: 'bg-green-500' },
                  { behavior: 'Alert', count: 12, percentage: 17, color: 'bg-yellow-500' },
                  { behavior: 'Protective', count: 8, percentage: 12, color: 'bg-blue-500' },
                  { behavior: 'Aggressive', count: 3, percentage: 4, color: 'bg-red-500' },
                  { behavior: 'Playful', count: 1, percentage: 2, color: 'bg-purple-500' },
                ].map((stat) => (
                  <div key={stat.behavior} className="text-center p-4 border rounded-lg">
                    <div className={`w-16 h-16 mx-auto rounded-full ${stat.color} flex items-center justify-center text-white text-2xl font-bold mb-2`}>
                      {stat.count}
                    </div>
                    <p className="font-medium">{stat.behavior}</p>
                    <p className="text-xs text-muted-foreground">{stat.percentage}% of observations</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Behavior Trends (7 Days)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { day: 'Monday', calm: 85, alert: 10, aggressive: 5 },
                    { day: 'Tuesday', calm: 78, alert: 15, aggressive: 7 },
                    { day: 'Wednesday', calm: 82, alert: 12, aggressive: 6 },
                    { day: 'Thursday', calm: 88, alert: 8, aggressive: 4 },
                    { day: 'Friday', calm: 75, alert: 18, aggressive: 7 },
                    { day: 'Saturday', calm: 90, alert: 7, aggressive: 3 },
                    { day: 'Sunday', calm: 87, alert: 10, aggressive: 3 },
                  ].map((day) => (
                    <div key={day.day} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{day.day}</span>
                        <span className="text-muted-foreground">{day.calm + day.alert + day.aggressive} observations</span>
                      </div>
                      <div className="h-6 bg-muted rounded-full overflow-hidden flex">
                        <div className="bg-green-500" style={{ width: `${day.calm}%` }} />
                        <div className="bg-yellow-500" style={{ width: `${day.alert}%` }} />
                        <div className="bg-red-500" style={{ width: `${day.aggressive}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>High-Risk Individuals</CardTitle>
                <CardDescription>Elephants requiring special monitoring</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { id: 'E-003', name: 'Bahadur', reason: 'Aggressive behavior near villages', risk: 'High' },
                    { id: 'E-009', name: 'Raju', reason: 'Crop raiding pattern', risk: 'Medium' },
                    { id: 'E-014', name: 'Vikram', reason: 'Unpredictable movement', risk: 'Medium' },
                  ].map((elephant) => (
                    <div key={elephant.id} className="flex items-start gap-3 p-3 border rounded-lg">
                      <AlertTriangle className={`h-5 w-5 mt-0.5 ${
                        elephant.risk === 'High' ? 'text-red-500' : 'text-yellow-500'
                      }`} />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-medium text-sm">{elephant.name}</p>
                          <Badge variant={elephant.risk === 'High' ? 'destructive' : 'secondary'}>
                            {elephant.risk} Risk
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">{elephant.id}</p>
                        <p className="text-xs mt-1">{elephant.reason}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Button className="w-full mt-4" variant="outline">
                  View All Risk Assessments
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Behavioral Insights & Patterns</CardTitle>
              <CardDescription>AI-generated observations from tracking data</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="p-4 bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Activity className="h-5 w-5 text-blue-500 mt-0.5" />
                    <div>
                      <p className="font-medium text-sm mb-1">Peak Activity Hours</p>
                      <p className="text-xs text-muted-foreground">
                        Most elephants show increased activity during early morning (5-7 AM) and evening (5-8 PM). This aligns with feeding and water consumption patterns.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Users className="h-5 w-5 text-green-500 mt-0.5" />
                    <div>
                      <p className="font-medium text-sm mb-1">Social Bonding</p>
                      <p className="text-xs text-muted-foreground">
                        Strong family bonds observed in Lakshmi Family herd. Matriarch consistently protects younger members and coordinates group movement.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-yellow-50 dark:bg-yellow-950 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-yellow-500 mt-0.5" />
                    <div>
                      <p className="font-medium text-sm mb-1">Territory Preferences</p>
                      <p className="text-xs text-muted-foreground">
                        Bull elephants like Raja and Bahadur prefer solitary territories, while female herds maintain stable home ranges near water sources.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
                    <div>
                      <p className="font-medium text-sm mb-1">Conflict Triggers</p>
                      <p className="text-xs text-muted-foreground">
                        Aggressive behavior increases during crop harvest season (Oct-Dec) when elephants are attracted to agricultural areas. Enhanced monitoring recommended.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}