"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { generateHistoricalData } from '@/lib/ml-simulator';
import { BarChart3, TrendingUp, MapPin, Clock, Activity } from 'lucide-react';
import { useMemo } from 'react';

export default function AnalyticsPage() {
  const historicalData = useMemo(() => generateHistoricalData(7), []);
  
  const totalDetections = historicalData.reduce((sum, d) => sum + d.detections, 0);
  const totalAlerts = historicalData.reduce((sum, d) => sum + d.alerts, 0);
  const avgConfidence = historicalData.reduce((sum, d) => sum + d.avgConfidence, 0) / historicalData.length;

  return (
    <div className="space-y-8">
      <div className="pt-4 space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Analytics & Insights</h1>
        <p className="text-muted-foreground">Predictive patterns and historical detection data</p>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Detections</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalDetections}</div>
            <p className="text-xs text-muted-foreground">Last 7 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Alerts Triggered</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalAlerts}</div>
            <p className="text-xs text-muted-foreground">Last 7 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Confidence</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{(avgConfidence * 100).toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">Model accuracy</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Response Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1.8s</div>
            <p className="text-xs text-muted-foreground">Avg alert time</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="trends" className="space-y-6">
        <TabsList>
          <TabsTrigger value="trends">Detection Trends</TabsTrigger>
          <TabsTrigger value="heatmap">Location Heatmap</TabsTrigger>
          <TabsTrigger value="patterns">Movement Patterns</TabsTrigger>
        </TabsList>

        <TabsContent value="trends" className="space-y-6">
          <Card>
            <CardHeader className="pb-6">
              <CardTitle>7-Day Detection History</CardTitle>
              <CardDescription>Daily elephant detection and alert statistics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {historicalData.map((day, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{day.date}</span>
                      <div className="flex gap-4">
                        <span className="text-muted-foreground">{day.detections} detections</span>
                        <span className="text-destructive">{day.alerts} alerts</span>
                      </div>
                    </div>
                    <div className="h-8 bg-muted rounded-lg overflow-hidden flex">
                      <div 
                        className="bg-blue-500" 
                        style={{ width: `${(day.detections / 25) * 100}%` }}
                      />
                      <div 
                        className="bg-destructive" 
                        style={{ width: `${(day.alerts / 25) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="heatmap" className="space-y-6">
          <Card>
            <CardHeader className="pb-6">
              <CardTitle>Detection Heatmap</CardTitle>
              <CardDescription>Geographic distribution of elephant sightings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-6">
                {['Kaziranga North', 'Kaziranga Central', 'Kaziranga South', 'Kaziranga East'].map((location, i) => {
                  const intensity = Math.random() * 50 + 50;
                  return (
                    <Card key={location}>
                      <CardHeader>
                        <CardTitle className="text-sm flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          {location}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Activity Level</span>
                            <span className="font-medium">{intensity.toFixed(0)}%</span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${intensity > 70 ? 'bg-destructive' : 'bg-green-500'}`}
                              style={{ width: `${intensity}%` }}
                            />
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {Math.floor(intensity / 5)} detections today
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="patterns" className="space-y-6">
          <Card>
            <CardHeader className="pb-6">
              <CardTitle>Movement Patterns</CardTitle>
              <CardDescription>Predicted elephant migration corridors</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="p-4 border rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">North → Central Corridor</h4>
                    <Badge>High Activity</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Peak movement expected: Evening (6-9 PM)
                  </p>
                  <div className="flex gap-2 text-xs">
                    <span className="px-2 py-1 bg-muted rounded">Herd Size: 8-12</span>
                    <span className="px-2 py-1 bg-muted rounded">Frequency: Daily</span>
                  </div>
                </div>

                <div className="p-4 border rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">Central → South Corridor</h4>
                    <Badge variant="secondary">Moderate Activity</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Peak movement expected: Morning (5-7 AM)
                  </p>
                  <div className="flex gap-2 text-xs">
                    <span className="px-2 py-1 bg-muted rounded">Herd Size: 4-6</span>
                    <span className="px-2 py-1 bg-muted rounded">Frequency: 3-4x/week</span>
                  </div>
                </div>

                <div className="p-4 border rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">East Boundary Zone</h4>
                    <Badge variant="outline">Low Activity</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Peak movement expected: Night (10 PM - 2 AM)
                  </p>
                  <div className="flex gap-2 text-xs">
                    <span className="px-2 py-1 bg-muted rounded">Herd Size: 2-4</span>
                    <span className="px-2 py-1 bg-muted rounded">Frequency: Weekly</span>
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