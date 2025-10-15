"use client"

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Users, Globe, MessageSquare, Phone, Award, MapPin, Camera, AlertTriangle, CheckCircle } from 'lucide-react';

export default function CommunityPage() {
  const [language, setLanguage] = useState('english');
  const [smsEnabled, setSmsEnabled] = useState(true);
  const [whatsappEnabled, setWhatsappEnabled] = useState(true);

  const communityReports = [
    {
      id: 'CR001',
      reporter: 'Ramesh Kumar',
      location: 'Village: Kohora, Near Tea Garden',
      timestamp: new Date(Date.now() - 30 * 60000),
      description: 'Spotted 4-5 elephants moving towards the village from forest side',
      status: 'verified',
      trustScore: 92,
      hasImage: true
    },
    {
      id: 'CR002',
      reporter: 'Anita Devi',
      location: 'Village: Bagori, Main Road',
      timestamp: new Date(Date.now() - 90 * 60000),
      description: 'Heard loud elephant calls near water body',
      status: 'investigating',
      trustScore: 88,
      hasImage: false
    },
    {
      id: 'CR003',
      reporter: 'Mohan Singh',
      location: 'Village: Agoratoli, Farm Area',
      timestamp: new Date(Date.now() - 180 * 60000),
      description: 'Elephant footprints found in crop field this morning',
      status: 'verified',
      trustScore: 95,
      hasImage: true
    }
  ];

  const topReporters = [
    { name: 'Ramesh Kumar', village: 'Kohora', reports: 47, verified: 43, trustScore: 91 },
    { name: 'Anita Devi', village: 'Bagori', reports: 38, verified: 35, trustScore: 92 },
    { name: 'Mohan Singh', village: 'Agoratoli', reports: 42, verified: 39, trustScore: 93 },
    { name: 'Lakshmi Bora', village: 'Kaziranga', reports: 29, verified: 27, trustScore: 93 },
  ];

  const languages = [
    { code: 'english', name: 'English', native: 'English' },
    { code: 'hindi', name: 'Hindi', native: 'हिंदी' },
    { code: 'assamese', name: 'Assamese', native: 'অসমীয়া' },
    { code: 'bengali', name: 'Bengali', native: 'বাংলা' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'default';
      case 'investigating': return 'secondary';
      case 'false': return 'destructive';
      default: return 'outline';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Community Network</h1>
          <p className="text-muted-foreground">Empowering local communities with real-time reporting</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger className="w-[180px]">
              <Globe className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {languages.map((lang) => (
                <SelectItem key={lang.code} value={lang.code}>
                  {lang.native} ({lang.name})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Reporters</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">248</div>
            <p className="text-xs text-muted-foreground">Across 12 villages</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reports Today</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">17</div>
            <p className="text-xs text-muted-foreground">14 verified</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3.2 min</div>
            <p className="text-xs text-muted-foreground">From report to alert</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Verification Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89.3%</div>
            <p className="text-xs text-muted-foreground">Accuracy score</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="reports" className="space-y-4">
        <TabsList>
          <TabsTrigger value="reports">Community Reports</TabsTrigger>
          <TabsTrigger value="submit">Submit Report</TabsTrigger>
          <TabsTrigger value="leaderboard">Top Reporters</TabsTrigger>
          <TabsTrigger value="channels">Alert Channels</TabsTrigger>
        </TabsList>

        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Community Sightings</CardTitle>
              <CardDescription>Crowdsourced reports from local villagers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {communityReports.map((report) => (
                  <Card key={report.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <CardTitle className="text-base">{report.reporter}</CardTitle>
                            <Badge variant="outline" className="text-xs">
                              <Award className="h-3 w-3 mr-1" />
                              Trust: {report.trustScore}%
                            </Badge>
                          </div>
                          <CardDescription className="flex items-center gap-2">
                            <MapPin className="h-3 w-3" />
                            {report.location}
                          </CardDescription>
                        </div>
                        <div className="text-right space-y-1">
                          <Badge variant={getStatusColor(report.status) as any}>
                            {report.status.toUpperCase()}
                          </Badge>
                          <p className="text-xs text-muted-foreground">
                            {Math.floor((Date.now() - report.timestamp.getTime()) / 60000)}m ago
                          </p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm">{report.description}</p>
                      
                      {report.hasImage && (
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Camera className="h-4 w-4" />
                          <span>Photo attached</span>
                        </div>
                      )}

                      <div className="flex gap-2 pt-2">
                        <Button size="sm" variant="outline" className="flex-1">View Details</Button>
                        {report.status === 'investigating' && (
                          <Button size="sm" className="flex-1">Verify Report</Button>
                        )}
                        <Button size="sm" variant="outline" className="flex-1">Contact Reporter</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="submit" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Submit Elephant Sighting</CardTitle>
              <CardDescription>Help protect your community by reporting elephant activity</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="reporter-name">Your Name *</Label>
                    <Input id="reporter-name" placeholder="Enter your name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reporter-phone">Phone Number *</Label>
                    <Input id="reporter-phone" placeholder="+91 98765 43210" />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="village">Village *</Label>
                    <Select>
                      <SelectTrigger id="village">
                        <SelectValue placeholder="Select your village" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="kohora">Kohora</SelectItem>
                        <SelectItem value="bagori">Bagori</SelectItem>
                        <SelectItem value="agoratoli">Agoratoli</SelectItem>
                        <SelectItem value="kaziranga">Kaziranga</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Specific Location *</Label>
                    <Input id="location" placeholder="e.g., Near tea garden, Main road" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="elephant-count">Number of Elephants</Label>
                  <Select>
                    <SelectTrigger id="elephant-count">
                      <SelectValue placeholder="Approximate count" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 elephant</SelectItem>
                      <SelectItem value="2-3">2-3 elephants</SelectItem>
                      <SelectItem value="4-5">4-5 elephants</SelectItem>
                      <SelectItem value="6-10">6-10 elephants (herd)</SelectItem>
                      <SelectItem value="10+">More than 10</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea 
                    id="description" 
                    placeholder="Describe what you observed: elephant behavior, direction of movement, any immediate danger..."
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="photo">Photo Evidence (Optional)</Label>
                  <Input id="photo" type="file" accept="image/*" />
                  <p className="text-xs text-muted-foreground">
                    Photos help verify reports. Keep safe distance while capturing.
                  </p>
                </div>

                <div className="flex items-center space-x-2 border p-4 rounded-lg">
                  <Switch id="immediate-danger" />
                  <div>
                    <Label htmlFor="immediate-danger" className="font-medium">
                      Immediate Danger Alert
                    </Label>
                    <p className="text-xs text-muted-foreground">
                      Check if elephants pose immediate threat to people or property
                    </p>
                  </div>
                </div>

                <Button type="submit" className="w-full" size="lg">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Submit Report
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="leaderboard" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Community Champions</CardTitle>
              <CardDescription>Top contributors to elephant monitoring efforts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topReporters.map((reporter, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 border rounded-lg">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold text-xl">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{reporter.name}</h3>
                        <Badge variant="outline" className="text-xs">
                          {reporter.village}
                        </Badge>
                      </div>
                      <div className="flex gap-4 text-sm text-muted-foreground">
                        <span>{reporter.reports} reports</span>
                        <span>•</span>
                        <span>{reporter.verified} verified</span>
                        <span>•</span>
                        <span className="text-green-500 font-medium">
                          Trust Score: {reporter.trustScore}%
                        </span>
                      </div>
                    </div>
                    <Award className={`h-8 w-8 ${
                      index === 0 ? 'text-yellow-500' :
                      index === 1 ? 'text-gray-400' :
                      index === 2 ? 'text-orange-600' :
                      'text-muted-foreground'
                    }`} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Earn Recognition</CardTitle>
              <CardDescription>Build trust and help your community</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Submit accurate reports</p>
                    <p className="text-xs text-muted-foreground">Verified reports increase your trust score</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                  <Camera className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Include photo evidence</p>
                    <p className="text-xs text-muted-foreground">Visual proof helps verify sightings faster</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-muted rounded-lg">
                  <AlertTriangle className="h-5 w-5 text-orange-500 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Report quickly and safely</p>
                    <p className="text-xs text-muted-foreground">Timely reports save lives and prevent conflicts</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="channels" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>SMS Alert System</CardTitle>
                <CardDescription>Text message notifications for elephant activity</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <MessageSquare className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <Label htmlFor="sms-alerts">SMS Alerts</Label>
                      <p className="text-xs text-muted-foreground">Receive text alerts</p>
                    </div>
                  </div>
                  <Switch 
                    id="sms-alerts" 
                    checked={smsEnabled}
                    onCheckedChange={setSmsEnabled}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sms-phone">Phone Number</Label>
                  <Input id="sms-phone" placeholder="+91 98765 43210" defaultValue="+91 98765 43210" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sms-language">Alert Language</Label>
                  <Select defaultValue="english">
                    <SelectTrigger id="sms-language">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {languages.map((lang) => (
                        <SelectItem key={lang.code} value={lang.code}>
                          {lang.native}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="p-3 bg-muted rounded-lg">
                  <p className="text-xs font-medium mb-1">Sample SMS Alert:</p>
                  <p className="text-xs text-muted-foreground">
                    "🐘 ALERT: Elephant spotted near Kohora village, heading towards tea garden. Stay alert. - Hathi Sathi"
                  </p>
                </div>

                <Button className="w-full">
                  <Phone className="mr-2 h-4 w-4" />
                  Test SMS Alert
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>WhatsApp Integration</CardTitle>
                <CardDescription>Rich alerts with photos and location via WhatsApp</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <MessageSquare className="h-5 w-5 text-green-500" />
                    <div>
                      <Label htmlFor="whatsapp-alerts">WhatsApp Alerts</Label>
                      <p className="text-xs text-muted-foreground">Rich media alerts</p>
                    </div>
                  </div>
                  <Switch 
                    id="whatsapp-alerts" 
                    checked={whatsappEnabled}
                    onCheckedChange={setWhatsappEnabled}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="whatsapp-phone">WhatsApp Number</Label>
                  <Input id="whatsapp-phone" placeholder="+91 98765 43210" defaultValue="+91 98765 43210" />
                </div>

                <div className="space-y-2">
                  <Label>Alert Types</Label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Switch id="wa-critical" defaultChecked />
                      <Label htmlFor="wa-critical" className="text-sm">Critical alerts</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch id="wa-warnings" defaultChecked />
                      <Label htmlFor="wa-warnings" className="text-sm">Warning notifications</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch id="wa-updates" />
                      <Label htmlFor="wa-updates" className="text-sm">Daily updates</Label>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg">
                  <p className="text-xs font-medium mb-1">Sample WhatsApp Alert:</p>
                  <p className="text-xs text-muted-foreground">
                    "🐘 CRITICAL ALERT<br/>
                    Location: Kohora Village<br/>
                    Elephants: 4-5 individuals<br/>
                    Direction: Moving towards residential area<br/>
                    [MAP] [PHOTO] [LIVE TRACKING]"
                  </p>
                </div>

                <Button className="w-full" variant="default">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Connect WhatsApp
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Language Preferences</CardTitle>
              <CardDescription>Receive alerts in your local language for better understanding</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {languages.map((lang) => (
                  <div key={lang.code} className="p-4 border rounded-lg space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold">{lang.name}</h3>
                        <p className="text-sm text-muted-foreground">{lang.native}</p>
                      </div>
                      <Switch defaultChecked={lang.code === 'english'} />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Enable alerts in {lang.name}
                    </p>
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