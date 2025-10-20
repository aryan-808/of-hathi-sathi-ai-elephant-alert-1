"use client"

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import DetectionCard from '@/components/DetectionCard';
import { generateDetection, generateSensors, generateAlerts, type DetectionResult } from '@/lib/ml-simulator';
import { AlertTriangle, Activity, Radio, Bell, TrendingUp, MapPin } from 'lucide-react';

export default function DashboardHome() {
  const [latestDetection, setLatestDetection] = useState<DetectionResult | null>(null);
  const [detectionHistory, setDetectionHistory] = useState<DetectionResult[]>([]);
  const [sensors, setSensors] = useState<any[]>([]);
  const [alerts, setAlerts] = useState<any[]>([]);

  useEffect(() => {
    // Initialize sensors and alerts
    setSensors(generateSensors());
    setAlerts(generateAlerts(5));

    // Initial detection
    const detection = generateDetection();
    setLatestDetection(detection);
    setDetectionHistory([detection]);

    // Simulate real-time detections every 8 seconds
    const interval = setInterval(() => {
      const newDetection = generateDetection();
      setLatestDetection(newDetection);
      setDetectionHistory(prev => [newDetection, ...prev.slice(0, 4)]);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const activeSensors = sensors.filter(s => s.status === 'active').length;
  const activeAlerts = alerts.filter(a => a.status === 'active').length;
  const systemHealth = sensors.length > 0 ? ((activeSensors / sensors.length) * 100).toFixed(0) : '0';

  return (
    <div className="space-y-8">
      <div className="pt-4 space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Hathi Sathi</h1>
        <p className="text-lg text-muted-foreground">Real-time elephant detection and early warning system</p>
      </div>

      {/* System Status Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Status</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">{systemHealth}%</div>
            <p className="text-xs text-muted-foreground">All systems operational</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Sensors</CardTitle>
            <Radio className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeSensors}/{sensors.length}</div>
            <p className="text-xs text-muted-foreground">IoT devices online</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{activeAlerts}</div>
            <p className="text-xs text-muted-foreground">Require attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Detection Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12/hr</div>
            <p className="text-xs text-muted-foreground">Average today</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Latest Detection */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              Latest Detection
            </CardTitle>
          </CardHeader>
          <CardContent>
            {latestDetection ? (
              <DetectionCard detection={latestDetection} />
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Activity className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>Waiting for detection...</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Active Alerts */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Active Alerts</CardTitle>
              <Button variant="outline" size="sm">View All</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {alerts.slice(0, 3).map((alert) => (
                <div key={alert.id} className="flex items-start gap-3 p-3 border rounded-lg">
                  <AlertTriangle className={`h-5 w-5 mt-0.5 ${
                    alert.severity === 'critical' || alert.severity === 'high' 
                      ? 'text-destructive' 
                      : 'text-yellow-500'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm font-medium truncate">{alert.message}</p>
                      <Badge variant={alert.severity === 'critical' ? 'destructive' : 'secondary'} className="ml-2 shrink-0">
                        {alert.severity}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      <span>{alert.location}</span>
                      <span>•</span>
                      <span>{Math.floor((Date.now() - alert.timestamp.getTime()) / 60000)}m ago</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detection History */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Detections</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {detectionHistory.slice(0, 3).map((detection) => (
              <DetectionCard key={detection.id} detection={detection} />
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Sensor Network Status */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Sensor Network Overview</CardTitle>
            <Button variant="outline" size="sm">Manage Sensors</Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            {['Kaziranga North', 'Kaziranga Central', 'Kaziranga South', 'Kaziranga East'].map((location) => {
              const locationSensors = sensors.filter(s => s.location === location);
              const activeCount = locationSensors.filter(s => s.status === 'active').length;
              
              return (
                <Card key={location}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      {location}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Status</span>
                        <span className="font-medium text-green-500">
                          {activeCount}/{locationSensors.length} Active
                        </span>
                      </div>
                      <div className="flex gap-1">
                        {locationSensors.map((sensor) => (
                          <div
                            key={sensor.sensorId}
                            className={`h-2 flex-1 rounded ${
                              sensor.status === 'active' 
                                ? 'bg-green-500' 
                                : sensor.status === 'warning'
                                ? 'bg-yellow-500'
                                : 'bg-red-500'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* ML Model Performance */}
      <Card>
        <CardHeader>
          <CardTitle>ML Model Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Image Detection Model</span>
                <Badge>v2.1.0</Badge>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Accuracy</span>
                  <span className="font-medium">94.2%</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Inference Time</span>
                  <span className="font-medium">120ms</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Status</span>
                  <span className="text-green-500 font-medium">Active</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Audio Classification Model</span>
                <Badge>v1.8.3</Badge>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Accuracy</span>
                  <span className="font-medium">91.7%</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Inference Time</span>
                  <span className="font-medium">85ms</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Status</span>
                  <span className="text-green-500 font-medium">Active</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Fusion Decision Model</span>
                <Badge>v3.0.1</Badge>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Accuracy</span>
                  <span className="font-medium">96.8%</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Inference Time</span>
                  <span className="font-medium">45ms</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Status</span>
                  <span className="text-green-500 font-medium">Active</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
