"use client"

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { generateSensors } from '@/lib/ml-simulator';
import { Camera, Volume2, Activity, Battery, MapPin, RefreshCw, Settings } from 'lucide-react';

export default function SensorsPage() {
  const [sensors] = useState(() => generateSensors());
  const [refreshing, setRefreshing] = useState(false);

  const cameraSensors = sensors.filter(s => s.type === 'camera');
  const audioSensors = sensors.filter(s => s.type === 'audio');
  const vibrationSensors = sensors.filter(s => s.type === 'vibration');

  const activeSensors = sensors.filter(s => s.status === 'active').length;
  const warningSensors = sensors.filter(s => s.status === 'warning').length;
  const inactiveSensors = sensors.filter(s => s.status === 'inactive').length;

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'default';
      case 'warning': return 'secondary';
      case 'inactive': return 'destructive';
      default: return 'default';
    }
  };

  const getBatteryColor = (level: number) => {
    if (level > 70) return 'text-green-500';
    if (level > 30) return 'text-yellow-500';
    return 'text-destructive';
  };

  const SensorCard = ({ sensor }: { sensor: any }) => {
    const Icon = sensor.type === 'camera' ? Camera : sensor.type === 'audio' ? Volume2 : Activity;
    
    return (
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${
                sensor.type === 'camera' ? 'bg-blue-500/10' : 
                sensor.type === 'audio' ? 'bg-green-500/10' : 
                'bg-purple-500/10'
              }`}>
                <Icon className={`h-5 w-5 ${
                  sensor.type === 'camera' ? 'text-blue-500' : 
                  sensor.type === 'audio' ? 'text-green-500' : 
                  'text-purple-500'
                }`} />
              </div>
              <div>
                <CardTitle className="text-base">{sensor.sensorId}</CardTitle>
                <CardDescription className="flex items-center gap-1 mt-1">
                  <MapPin className="h-3 w-3" />
                  {sensor.location}
                </CardDescription>
              </div>
            </div>
            <Badge variant={getStatusColor(sensor.status) as any}>
              {sensor.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground flex items-center gap-2">
                <Battery className={`h-4 w-4 ${getBatteryColor(sensor.batteryLevel)}`} />
                Battery Level
              </span>
              <span className="font-medium">{sensor.batteryLevel.toFixed(0)}%</span>
            </div>
            <Progress value={sensor.batteryLevel} className="h-2" />
          </div>

          <div className="flex items-center justify-between text-sm pt-2 border-t">
            <span className="text-muted-foreground">Last Update</span>
            <span className="font-medium">
              {Math.floor((Date.now() - sensor.lastUpdate.getTime()) / 60000)}m ago
            </span>
          </div>

          <div className="flex gap-2">
            <Button size="sm" variant="outline" className="flex-1">
              <Settings className="h-3 w-3 mr-1" />
              Configure
            </Button>
            <Button size="sm" variant="outline" className="flex-1">
              View Feed
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-8">
      <div className="pt-4 space-y-2 flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Sensor Network</h1>
          <p className="text-muted-foreground">Monitor IoT devices and data feeds</p>
        </div>
        <Button onClick={handleRefresh} disabled={refreshing}>
          <RefreshCw className={`mr-2 h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
          Refresh Status
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Sensors</CardTitle>
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeSensors}</div>
            <p className="text-xs text-muted-foreground">Operating normally</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Warning Status</CardTitle>
            <div className="h-2 w-2 rounded-full bg-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{warningSensors}</div>
            <p className="text-xs text-muted-foreground">Require attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inactive Sensors</CardTitle>
            <div className="h-2 w-2 rounded-full bg-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inactiveSensors}</div>
            <p className="text-xs text-muted-foreground">Need maintenance</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">All Sensors ({sensors.length})</TabsTrigger>
          <TabsTrigger value="camera">
            <Camera className="h-4 w-4 mr-2" />
            Cameras ({cameraSensors.length})
          </TabsTrigger>
          <TabsTrigger value="audio">
            <Volume2 className="h-4 w-4 mr-2" />
            Audio ({audioSensors.length})
          </TabsTrigger>
          <TabsTrigger value="vibration">
            <Activity className="h-4 w-4 mr-2" />
            Vibration ({vibrationSensors.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sensors.map((sensor) => (
              <SensorCard key={sensor.sensorId} sensor={sensor} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="camera" className="space-y-6">
          <Card>
            <CardHeader className="pb-6">
              <CardTitle>Live Camera Feeds</CardTitle>
              <CardDescription>Real-time video monitoring with AI detection</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-6">
                {cameraSensors.slice(0, 4).map((sensor) => (
                  <div key={sensor.sensorId} className="space-y-2">
                    <div className="aspect-video bg-muted rounded-lg relative overflow-hidden">
                      <img 
                        src="https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=400&q=80" 
                        alt="Camera feed"
                        className="object-cover w-full h-full"
                      />
                      <div className="absolute top-2 left-2 flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                        <span className="text-xs bg-black/70 text-white px-2 py-1 rounded">LIVE</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{sensor.sensorId}</span>
                      <Badge variant="outline" className="text-xs">{sensor.location}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cameraSensors.map((sensor) => (
              <SensorCard key={sensor.sensorId} sensor={sensor} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="audio" className="space-y-6">
          <Card>
            <CardHeader className="pb-6">
              <CardTitle>Audio Monitoring</CardTitle>
              <CardDescription>Elephant rumble detection using MFCC analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {audioSensors.slice(0, 3).map((sensor) => (
                  <div key={sensor.sensorId} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Volume2 className="h-5 w-5 text-green-500" />
                        <div>
                          <p className="font-medium">{sensor.sensorId}</p>
                          <p className="text-xs text-muted-foreground">{sensor.location}</p>
                        </div>
                      </div>
                      <Badge variant={getStatusColor(sensor.status) as any}>
                        {sensor.status}
                      </Badge>
                    </div>
                    <div className="h-20 bg-muted rounded-lg flex items-center justify-center">
                      <div className="flex items-end gap-1">
                        {Array.from({ length: 40 }).map((_, i) => (
                          <div
                            key={i}
                            className="w-1 bg-green-500 rounded-t"
                            style={{ height: `${Math.random() * 60 + 20}%` }}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1">
                        Play Recording
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1">
                        View Spectrogram
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {audioSensors.map((sensor) => (
              <SensorCard key={sensor.sensorId} sensor={sensor} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="vibration" className="space-y-6">
          <Card>
            <CardHeader className="pb-6">
              <CardTitle>Ground Vibration Analysis</CardTitle>
              <CardDescription>Seismic detection of elephant movement patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {vibrationSensors.slice(0, 3).map((sensor) => (
                  <div key={sensor.sensorId} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Activity className="h-5 w-5 text-purple-500" />
                        <div>
                          <p className="font-medium">{sensor.sensorId}</p>
                          <p className="text-xs text-muted-foreground">{sensor.location}</p>
                        </div>
                      </div>
                      <Badge variant={getStatusColor(sensor.status) as any}>
                        {sensor.status}
                      </Badge>
                    </div>
                    <div className="h-24 bg-muted rounded-lg p-4">
                      <svg viewBox="0 0 400 80" className="w-full h-full">
                        <path
                          d={`M 0 40 ${Array.from({ length: 100 })
                            .map((_, i) => {
                              const x = (i / 100) * 400;
                              const y = 40 + Math.sin(i / 5) * 20 + Math.random() * 10;
                              return `L ${x} ${y}`;
                            })
                            .join(' ')}`}
                          stroke="rgb(168, 85, 247)"
                          strokeWidth="2"
                          fill="none"
                        />
                      </svg>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="p-2 bg-muted rounded text-center">
                        <p className="text-muted-foreground">Amplitude</p>
                        <p className="font-medium">{(Math.random() * 5).toFixed(2)} Hz</p>
                      </div>
                      <div className="p-2 bg-muted rounded text-center">
                        <p className="text-muted-foreground">Frequency</p>
                        <p className="font-medium">{(Math.random() * 20 + 10).toFixed(1)} Hz</p>
                      </div>
                      <div className="p-2 bg-muted rounded text-center">
                        <p className="text-muted-foreground">Confidence</p>
                        <p className="font-medium">{(Math.random() * 30 + 65).toFixed(0)}%</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {vibrationSensors.map((sensor) => (
              <SensorCard key={sensor.sensorId} sensor={sensor} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
