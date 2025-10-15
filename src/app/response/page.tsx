"use client"

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Zap, Volume2, Lightbulb, AlertTriangle, Phone, MapPin, Shield, Target, Bell, Radio } from 'lucide-react';

export default function ResponsePage() {
  const [autoMode, setAutoMode] = useState(true);
  const [lightsEnabled, setLightsEnabled] = useState(true);
  const [soundsEnabled, setSoundsEnabled] = useState(true);

  const deterrents = [
    { 
      id: 'DET-001', 
      name: 'North Entrance Lights', 
      type: 'lights', 
      location: 'Kaziranga North',
      status: 'active',
      lastTriggered: '2 hours ago',
      effectiveness: 87
    },
    { 
      id: 'DET-002', 
      name: 'Tea Estate Sound System', 
      type: 'sound', 
      location: 'Tea Garden Border',
      status: 'standby',
      lastTriggered: '5 hours ago',
      effectiveness: 92
    },
    { 
      id: 'DET-003', 
      name: 'Village Perimeter Lights', 
      type: 'lights', 
      location: 'Kohora Village',
      status: 'active',
      lastTriggered: '30 minutes ago',
      effectiveness: 78
    },
    { 
      id: 'DET-004', 
      name: 'Central Corridor Sirens', 
      type: 'sound', 
      location: 'Kaziranga Central',
      status: 'standby',
      lastTriggered: '1 day ago',
      effectiveness: 85
    },
  ];

  const geofences = [
    {
      id: 'GF-001',
      name: 'Kohora Village Protection Zone',
      radius: '500m',
      status: 'active',
      alerts: 12,
      priority: 'critical'
    },
    {
      id: 'GF-002',
      name: 'Tea Estate Buffer',
      radius: '800m',
      status: 'active',
      alerts: 8,
      priority: 'high'
    },
    {
      id: 'GF-003',
      name: 'School Safety Perimeter',
      radius: '1000m',
      status: 'active',
      alerts: 3,
      priority: 'critical'
    },
    {
      id: 'GF-004',
      name: 'Agricultural Fields',
      radius: '600m',
      status: 'monitoring',
      alerts: 15,
      priority: 'medium'
    },
  ];

  const emergencyContacts = [
    { name: 'Forest Department', number: '+91 98765 43210', role: 'Primary Response', status: 'available' },
    { name: 'Wildlife Rescue Team', number: '+91 98765 43211', role: 'Animal Handling', status: 'available' },
    { name: 'Local Police Station', number: '+91 98765 43212', role: 'Law Enforcement', status: 'available' },
    { name: 'Village Head (Kohora)', number: '+91 98765 43213', role: 'Community Leader', status: 'on-call' },
  ];

  const protocols = [
    {
      name: 'Critical Threat Protocol',
      trigger: 'Elephant within 100m of human settlement',
      actions: ['Activate all local deterrents', 'Alert forest department', 'Notify nearby residents', 'Deploy mobile response team'],
      autoActivate: true
    },
    {
      name: 'Crop Protection Protocol',
      trigger: 'Elephant detected in agricultural area',
      actions: ['Activate sound deterrents', 'Alert farm owners', 'Monitor movement', 'Log incident'],
      autoActivate: true
    },
    {
      name: 'Night Movement Protocol',
      trigger: 'Elephant activity between 10 PM - 5 AM',
      actions: ['Activate lighting systems', 'Increase monitoring', 'Alert night patrol', 'Enable auto-tracking'],
      autoActivate: true
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'default';
      case 'standby': return 'secondary';
      case 'offline': return 'destructive';
      case 'monitoring': return 'outline';
      default: return 'secondary';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'destructive';
      case 'high': return 'default';
      case 'medium': return 'secondary';
      default: return 'outline';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Automated Response System</h1>
          <p className="text-muted-foreground">Smart deterrents and emergency protocols</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Label htmlFor="auto-mode">Auto Response</Label>
            <Switch 
              id="auto-mode" 
              checked={autoMode}
              onCheckedChange={setAutoMode}
            />
          </div>
          <Badge variant={autoMode ? 'default' : 'secondary'} className="text-sm">
            {autoMode ? 'AUTOMATED' : 'MANUAL'}
          </Badge>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Deterrents</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{deterrents.filter(d => d.status === 'active').length}</div>
            <p className="text-xs text-muted-foreground">Currently deployed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Geofences</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{geofences.filter(g => g.status === 'active').length}</div>
            <p className="text-xs text-muted-foreground">Protected zones</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Auto Responses</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">Last 24 hours</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <Bell className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">91.3%</div>
            <p className="text-xs text-muted-foreground">Threat mitigation</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="deterrents" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="deterrents">Smart Deterrents</TabsTrigger>
          <TabsTrigger value="geofences">Geofenced Zones</TabsTrigger>
          <TabsTrigger value="protocols">Emergency Protocols</TabsTrigger>
          <TabsTrigger value="contacts">Response Team</TabsTrigger>
        </TabsList>

        <TabsContent value="deterrents" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Light Deterrent Control</CardTitle>
                <CardDescription>Automated LED strobe lights to deter elephants</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Lightbulb className="h-5 w-5 text-yellow-500" />
                    <div>
                      <Label htmlFor="lights-system">Light System</Label>
                      <p className="text-xs text-muted-foreground">Auto-activate on detection</p>
                    </div>
                  </div>
                  <Switch 
                    id="lights-system" 
                    checked={lightsEnabled}
                    onCheckedChange={setLightsEnabled}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Brightness Level</span>
                    <span className="font-medium">85%</span>
                  </div>
                  <Slider defaultValue={[85]} max={100} step={5} />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Flash Frequency</span>
                    <span className="font-medium">Medium</span>
                  </div>
                  <Select defaultValue="medium">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low (1 Hz)</SelectItem>
                      <SelectItem value="medium">Medium (3 Hz)</SelectItem>
                      <SelectItem value="high">High (5 Hz)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Activation Duration</Label>
                  <Input type="number" defaultValue="300" placeholder="Seconds" />
                  <p className="text-xs text-muted-foreground">Auto-shutoff after specified duration</p>
                </div>

                <Button className="w-full">
                  <Lightbulb className="mr-2 h-4 w-4" />
                  Test Light System
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Sound Deterrent Control</CardTitle>
                <CardDescription>Elephant distress calls and loud sirens</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Volume2 className="h-5 w-5 text-blue-500" />
                    <div>
                      <Label htmlFor="sound-system">Sound System</Label>
                      <p className="text-xs text-muted-foreground">Auto-activate on detection</p>
                    </div>
                  </div>
                  <Switch 
                    id="sound-system" 
                    checked={soundsEnabled}
                    onCheckedChange={setSoundsEnabled}
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Volume Level</span>
                    <span className="font-medium">75 dB</span>
                  </div>
                  <Slider defaultValue={[75]} max={100} step={5} />
                </div>

                <div className="space-y-2">
                  <Label>Sound Type</Label>
                  <Select defaultValue="distress">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="distress">Elephant Distress Call</SelectItem>
                      <SelectItem value="bee">Bee Swarm Sound</SelectItem>
                      <SelectItem value="siren">Warning Siren</SelectItem>
                      <SelectItem value="mixed">Mixed Pattern</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Play Duration</Label>
                  <Input type="number" defaultValue="180" placeholder="Seconds" />
                  <p className="text-xs text-muted-foreground">Repeat cycles until threat cleared</p>
                </div>

                <Button className="w-full">
                  <Volume2 className="mr-2 h-4 w-4" />
                  Test Sound System
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Deterrent Devices Status</CardTitle>
              <CardDescription>Real-time monitoring of all smart deterrent installations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {deterrents.map((deterrent) => (
                  <Card key={deterrent.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            {deterrent.type === 'lights' ? (
                              <Lightbulb className="h-4 w-4 text-yellow-500" />
                            ) : (
                              <Volume2 className="h-4 w-4 text-blue-500" />
                            )}
                            <CardTitle className="text-base">{deterrent.name}</CardTitle>
                          </div>
                          <CardDescription className="flex items-center gap-2">
                            <MapPin className="h-3 w-3" />
                            {deterrent.location}
                          </CardDescription>
                        </div>
                        <Badge variant={getStatusColor(deterrent.status) as any}>
                          {deterrent.status.toUpperCase()}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-3 gap-4 text-sm mb-4">
                        <div>
                          <div className="text-muted-foreground text-xs">Last Triggered</div>
                          <div className="font-medium">{deterrent.lastTriggered}</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground text-xs">Effectiveness</div>
                          <div className="font-medium">{deterrent.effectiveness}%</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground text-xs">Device ID</div>
                          <div className="font-medium">{deterrent.id}</div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-xs text-muted-foreground mb-1">
                          <span>Effectiveness Rating</span>
                          <span>{deterrent.effectiveness}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${
                              deterrent.effectiveness >= 80 ? 'bg-green-500' :
                              deterrent.effectiveness >= 60 ? 'bg-yellow-500' :
                              'bg-red-500'
                            }`}
                            style={{ width: `${deterrent.effectiveness}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex gap-2 mt-4">
                        <Button size="sm" variant="outline" className="flex-1">
                          <Zap className="h-3 w-3 mr-1" />
                          Activate Now
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">Configure</Button>
                        <Button size="sm" variant="outline" className="flex-1">View Logs</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="geofences" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Protected Zones Map</CardTitle>
                  <CardDescription>Geographic boundaries with automated alert triggers</CardDescription>
                </div>
                <Button>
                  <Target className="mr-2 h-4 w-4" />
                  Create New Geofence
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-950 dark:to-blue-950 rounded-lg relative overflow-hidden">
                {/* Simulated map with geofences */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-full h-full">
                    {/* Geofence circles */}
                    <div className="absolute top-1/4 left-1/4 w-48 h-48 border-4 border-red-500 rounded-full opacity-30" />
                    <div className="absolute top-1/4 left-1/4 w-48 h-48 border-2 border-red-500 rounded-full" />
                    <div className="absolute top-1/4 left-1/4 flex items-center justify-center w-48 h-48">
                      <MapPin className="h-8 w-8 text-red-500" />
                    </div>

                    <div className="absolute bottom-1/4 right-1/4 w-64 h-64 border-4 border-orange-500 rounded-full opacity-30" />
                    <div className="absolute bottom-1/4 right-1/4 w-64 h-64 border-2 border-orange-500 rounded-full" />
                    <div className="absolute bottom-1/4 right-1/4 flex items-center justify-center w-64 h-64">
                      <MapPin className="h-8 w-8 text-orange-500" />
                    </div>

                    <div className="absolute top-1/2 left-1/2 w-56 h-56 border-4 border-red-500 rounded-full opacity-30" />
                    <div className="absolute top-1/2 left-1/2 w-56 h-56 border-2 border-red-500 rounded-full" />
                    <div className="absolute top-1/2 left-1/2 flex items-center justify-center w-56 h-56">
                      <MapPin className="h-8 w-8 text-red-500" />
                    </div>
                  </div>
                </div>

                <div className="absolute top-4 left-4 bg-background/90 p-3 rounded-lg space-y-1 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 border-2 border-red-500 rounded-full" />
                    <span>Critical Priority</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 border-2 border-orange-500 rounded-full" />
                    <span>High Priority</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 border-2 border-yellow-500 rounded-full" />
                    <span>Medium Priority</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Active Geofences</CardTitle>
              <CardDescription>Configure alert boundaries and automated responses</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {geofences.map((fence) => (
                  <Card key={fence.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <CardTitle className="text-base">{fence.name}</CardTitle>
                          <CardDescription>Radius: {fence.radius} • {fence.alerts} alerts triggered</CardDescription>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={getPriorityColor(fence.priority) as any}>
                            {fence.priority.toUpperCase()}
                          </Badge>
                          <Badge variant={getStatusColor(fence.status) as any}>
                            {fence.status.toUpperCase()}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Alert Threshold</Label>
                            <Select defaultValue="enter">
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="enter">On Zone Entry</SelectItem>
                                <SelectItem value="approach">On Approach (100m)</SelectItem>
                                <SelectItem value="inside">While Inside Zone</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label>Auto Response</Label>
                            <Select defaultValue="full">
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="none">Manual Only</SelectItem>
                                <SelectItem value="alert">Alerts Only</SelectItem>
                                <SelectItem value="full">Full Response</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="flex-1">Edit Boundary</Button>
                          <Button size="sm" variant="outline" className="flex-1">View History</Button>
                          <Button size="sm" variant="outline" className="flex-1">Test Alert</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="protocols" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Emergency Response Protocols</CardTitle>
              <CardDescription>Automated action sequences for different threat scenarios</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {protocols.map((protocol, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <CardTitle className="text-base">{protocol.name}</CardTitle>
                          <CardDescription>{protocol.trigger}</CardDescription>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch defaultChecked={protocol.autoActivate} />
                          <Badge variant={protocol.autoActivate ? 'default' : 'secondary'}>
                            {protocol.autoActivate ? 'AUTO' : 'MANUAL'}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div>
                          <p className="text-sm font-medium mb-2">Automated Actions:</p>
                          <div className="space-y-2">
                            {protocol.actions.map((action, i) => (
                              <div key={i} className="flex items-start gap-2 text-sm">
                                <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold mt-0.5">
                                  {i + 1}
                                </div>
                                <span className="flex-1">{action}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex gap-2 pt-2">
                          <Button size="sm" variant="outline" className="flex-1">Edit Protocol</Button>
                          <Button size="sm" variant="outline" className="flex-1">View Logs</Button>
                          <Button size="sm" className="flex-1">
                            <Zap className="h-3 w-3 mr-1" />
                            Execute Now
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Create Custom Protocol</CardTitle>
              <CardDescription>Design your own automated response sequence</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="protocol-name">Protocol Name</Label>
                  <Input id="protocol-name" placeholder="e.g., School Safety Protocol" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="trigger">Trigger Condition</Label>
                  <Select>
                    <SelectTrigger id="trigger">
                      <SelectValue placeholder="Select trigger condition" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="distance">Distance threshold</SelectItem>
                      <SelectItem value="geofence">Geofence breach</SelectItem>
                      <SelectItem value="time">Time-based</SelectItem>
                      <SelectItem value="behavior">Elephant behavior</SelectItem>
                      <SelectItem value="count">Herd size</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Response Actions</Label>
                  <div className="space-y-2 p-4 border rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Switch id="action-lights" />
                      <Label htmlFor="action-lights">Activate light deterrents</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch id="action-sounds" />
                      <Label htmlFor="action-sounds">Activate sound deterrents</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch id="action-alert" />
                      <Label htmlFor="action-alert">Send SMS alerts</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch id="action-team" />
                      <Label htmlFor="action-team">Notify response team</Label>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch id="auto-activate" />
                  <Label htmlFor="auto-activate">Enable automatic activation</Label>
                </div>

                <Button className="w-full">
                  <Shield className="mr-2 h-4 w-4" />
                  Create Protocol
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contacts" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Emergency Response Team</CardTitle>
                  <CardDescription>Primary contacts for critical situations</CardDescription>
                </div>
                <Button>
                  <Phone className="mr-2 h-4 w-4" />
                  Add Contact
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {emergencyContacts.map((contact, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <CardTitle className="text-base">{contact.name}</CardTitle>
                          <CardDescription>{contact.role}</CardDescription>
                        </div>
                        <Badge variant={contact.status === 'available' ? 'default' : 'secondary'}>
                          {contact.status.toUpperCase()}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{contact.number}</span>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Phone className="h-3 w-3 mr-1" />
                            Call
                          </Button>
                          <Button size="sm" variant="outline">
                            <Radio className="h-3 w-3 mr-1" />
                            Alert
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Broadcast Alert</CardTitle>
                <CardDescription>Send emergency notification to all contacts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Alert Type</Label>
                  <Select defaultValue="critical">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="critical">Critical Emergency</SelectItem>
                      <SelectItem value="warning">High Priority Warning</SelectItem>
                      <SelectItem value="info">Information Update</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="alert-message">Message</Label>
                  <Input 
                    id="alert-message" 
                    placeholder="Emergency alert message..."
                    defaultValue="Elephant spotted near Kohora Village - immediate response required"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Notify</Label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Switch id="notify-forest" defaultChecked />
                      <Label htmlFor="notify-forest">Forest Department</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch id="notify-rescue" defaultChecked />
                      <Label htmlFor="notify-rescue">Wildlife Rescue</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch id="notify-police" />
                      <Label htmlFor="notify-police">Local Police</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch id="notify-community" defaultChecked />
                      <Label htmlFor="notify-community">Community Leaders</Label>
                    </div>
                  </div>
                </div>

                <Button className="w-full" variant="destructive">
                  <AlertTriangle className="mr-2 h-4 w-4" />
                  Send Emergency Alert
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Response Team Status</CardTitle>
                <CardDescription>Real-time availability tracking</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium text-sm">Mobile Response Unit</p>
                      <p className="text-xs text-muted-foreground">Field team with deterrents</p>
                    </div>
                    <Badge>ON DUTY</Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium text-sm">Veterinary Team</p>
                      <p className="text-xs text-muted-foreground">Medical support</p>
                    </div>
                    <Badge variant="secondary">ON CALL</Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium text-sm">Night Patrol</p>
                      <p className="text-xs text-muted-foreground">10 PM - 6 AM shift</p>
                    </div>
                    <Badge>ACTIVE</Badge>
                  </div>

                  <div className="p-4 bg-muted rounded-lg space-y-2">
                    <div className="flex items-center gap-2">
                      <Radio className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium">Last Deployment</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      2 hours ago - Tea Estate Border<br/>
                      Successfully diverted elephant herd
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}