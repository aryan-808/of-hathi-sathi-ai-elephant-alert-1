"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { TrendingUp, MapPin, AlertTriangle, Clock, Target, Brain, Download } from 'lucide-react';

export default function PredictivePage() {
  const riskZones = [
    { 
      zone: 'Kaziranga North Border', 
      risk: 92, 
      prediction: 'High probability of elephant crossing in next 12-24 hours',
      factors: ['Recent crop harvest', 'Water source proximity', 'Historical pattern match'],
      recommendedActions: ['Alert nearby villages', 'Deploy mobile deterrents', 'Increase monitoring']
    },
    { 
      zone: 'Central Tea Estates', 
      risk: 78, 
      prediction: 'Moderate risk within 24-48 hours',
      factors: ['Herd movement detected upstream', 'Favorable weather conditions'],
      recommendedActions: ['Notify estate workers', 'Activate warning systems']
    },
    { 
      zone: 'East Village Corridor', 
      risk: 45, 
      prediction: 'Low to moderate risk this week',
      factors: ['Seasonal migration path', 'Limited recent activity'],
      recommendedActions: ['Maintain standard monitoring']
    },
    { 
      zone: 'South Forest Edge', 
      risk: 35, 
      prediction: 'Low risk - stable conditions',
      factors: ['Adequate forest resources', 'No displacement indicators'],
      recommendedActions: ['Continue routine patrols']
    }
  ];

  const migrationForecasts = [
    {
      herdId: 'Herd Alpha (12 elephants)',
      currentLocation: 'Kaziranga North Sector',
      predictedPath: 'North → Central → East Village',
      timeframe: '18-24 hours',
      confidence: 88,
      peakTime: 'Tonight 8 PM - 2 AM',
      triggers: ['Water source depletion', 'Food scarcity in current area']
    },
    {
      herdId: 'Herd Beta (6 elephants)',
      currentLocation: 'Central Tea Estates',
      predictedPath: 'Central → South Forest',
      timeframe: '36-48 hours',
      confidence: 74,
      peakTime: 'Tomorrow evening 6-10 PM',
      triggers: ['Seasonal pattern', 'Weather change']
    },
    {
      herdId: 'Lone Bull Elephant',
      currentLocation: 'East Boundary',
      predictedPath: 'East → North (circular route)',
      timeframe: '12-18 hours',
      confidence: 91,
      peakTime: 'Early morning 4-7 AM',
      triggers: ['Territorial behavior', 'Mating season activity']
    }
  ];

  const conflictScores = [
    { area: 'Village Cluster A', score: 8.4, trend: 'increasing', incidents: 3, lastIncident: '2 days ago' },
    { area: 'Village Cluster B', score: 6.2, trend: 'stable', incidents: 1, lastIncident: '1 week ago' },
    { area: 'Tea Estate Workers', score: 7.1, trend: 'decreasing', incidents: 2, lastIncident: '4 days ago' },
    { area: 'Forest Border Homes', score: 9.2, trend: 'increasing', incidents: 5, lastIncident: 'Yesterday' }
  ];

  const getRiskColor = (risk: number) => {
    if (risk >= 80) return 'bg-red-500';
    if (risk >= 60) return 'bg-orange-500';
    if (risk >= 40) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getTrendIcon = (trend: string) => {
    if (trend === 'increasing') return '↑';
    if (trend === 'decreasing') return '↓';
    return '→';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Predictive Intelligence</h1>
          <p className="text-muted-foreground">AI-powered forecasting and risk analysis</p>
        </div>
        <Button>
          <Download className="mr-2 h-4 w-4" />
          Export Report
        </Button>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">High Risk Zones</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">Require immediate attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Forecasts</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Next 48 hours</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Model Accuracy</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89.3%</div>
            <p className="text-xs text-muted-foreground">Last 30 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conflicts Prevented</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">47</div>
            <p className="text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="risk-map" className="space-y-4">
        <TabsList>
          <TabsTrigger value="risk-map">Risk Heat Map</TabsTrigger>
          <TabsTrigger value="migration">Migration Forecast</TabsTrigger>
          <TabsTrigger value="conflict">Conflict Probability</TabsTrigger>
        </TabsList>

        <TabsContent value="risk-map" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Real-Time Risk Heat Map</CardTitle>
              <CardDescription>AI-predicted danger zones based on historical data, weather, and elephant movement</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {riskZones.map((zone, index) => (
                  <div key={index} className="border rounded-lg p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          <MapPin className="h-5 w-5 text-muted-foreground" />
                          <h3 className="font-semibold text-lg">{zone.zone}</h3>
                        </div>
                        <p className="text-sm text-muted-foreground ml-8">{zone.prediction}</p>
                      </div>
                      <Badge variant={zone.risk >= 80 ? 'destructive' : zone.risk >= 60 ? 'default' : 'secondary'} className="text-lg px-3 py-1">
                        {zone.risk}% Risk
                      </Badge>
                    </div>

                    <div className="ml-8 space-y-2">
                      <div className="h-3 bg-muted rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${getRiskColor(zone.risk)} transition-all duration-500`}
                          style={{ width: `${zone.risk}%` }}
                        />
                      </div>

                      <div className="grid md:grid-cols-2 gap-4 pt-2">
                        <div>
                          <p className="text-xs font-medium text-muted-foreground mb-2">Contributing Factors:</p>
                          <ul className="space-y-1">
                            {zone.factors.map((factor, i) => (
                              <li key={i} className="text-xs flex items-start gap-2">
                                <span className="text-primary">•</span>
                                <span>{factor}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-muted-foreground mb-2">Recommended Actions:</p>
                          <ul className="space-y-1">
                            {zone.recommendedActions.map((action, i) => (
                              <li key={i} className="text-xs flex items-start gap-2">
                                <span className="text-green-500">✓</span>
                                <span>{action}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="migration" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>24-48 Hour Migration Forecast</CardTitle>
              <CardDescription>Predicted elephant movement patterns using ML analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {migrationForecasts.map((forecast, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-base">{forecast.herdId}</CardTitle>
                          <CardDescription className="flex items-center gap-2 mt-1">
                            <MapPin className="h-3 w-3" />
                            Currently at: {forecast.currentLocation}
                          </CardDescription>
                        </div>
                        <Badge variant={forecast.confidence >= 85 ? 'default' : 'secondary'}>
                          {forecast.confidence}% Confidence
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="bg-muted p-4 rounded-lg space-y-2">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-primary" />
                          <span className="font-medium">Predicted Path:</span>
                          <span className="text-sm">{forecast.predictedPath}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-primary" />
                          <span className="font-medium">Expected Movement:</span>
                          <span className="text-sm">{forecast.peakTime}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4 text-primary" />
                          <span className="font-medium">Timeframe:</span>
                          <span className="text-sm">{forecast.timeframe}</span>
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-medium text-muted-foreground mb-2">Movement Triggers:</p>
                        <div className="flex gap-2">
                          {forecast.triggers.map((trigger, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {trigger}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1">Activate Alerts</Button>
                        <Button size="sm" variant="outline" className="flex-1">View on Map</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="conflict" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Human-Elephant Conflict Probability Scoring</CardTitle>
              <CardDescription>Risk assessment for specific areas and communities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {conflictScores.map((area, index) => (
                  <div key={index} className="border rounded-lg p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold flex items-center gap-2">
                          {area.area}
                          <span className="text-lg">{getTrendIcon(area.trend)}</span>
                        </h3>
                        <p className="text-xs text-muted-foreground mt-1">
                          Trend: <span className={`font-medium ${
                            area.trend === 'increasing' ? 'text-destructive' : 
                            area.trend === 'decreasing' ? 'text-green-500' : 
                            'text-yellow-500'
                          }`}>{area.trend}</span>
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">{area.score}/10</div>
                        <p className="text-xs text-muted-foreground">Conflict Score</p>
                      </div>
                    </div>

                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${getRiskColor(area.score * 10)}`}
                        style={{ width: `${area.score * 10}%` }}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Incidents (7 days):</span>
                        <span className="font-medium">{area.incidents}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Last Incident:</span>
                        <span className="font-medium">{area.lastIncident}</span>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button size="sm" variant="outline" className="flex-1">View History</Button>
                      <Button size="sm" variant="outline" className="flex-1">Deploy Resources</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}