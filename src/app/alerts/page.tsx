"use client"

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { generateAlerts } from '@/lib/ml-simulator';
import { Bell, CheckCircle, AlertTriangle, Phone, Mail, MessageSquare } from 'lucide-react';

export default function AlertsPage() {
  const alerts = useMemo(() => generateAlerts(15), []);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [smsEnabled, setSmsEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(true);

  const activeAlerts = alerts.filter(a => a.status === 'active');
  const acknowledgedAlerts = alerts.filter(a => a.status === 'acknowledged');
  const resolvedAlerts = alerts.filter(a => a.status === 'resolved');

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'destructive';
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'default';
    }
  };

  const AlertCard = ({ alert }: { alert: any }) => (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-base">{alert.message}</CardTitle>
            <CardDescription>{alert.location}</CardDescription>
          </div>
          <Badge variant={getSeverityColor(alert.severity) as any}>
            {alert.severity.toUpperCase()}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Confidence Score</span>
            <span className="font-medium">{(alert.confidence * 100).toFixed(1)}%</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Time</span>
            <span className="font-medium">{alert.timestamp.toLocaleString()}</span>
          </div>
          <div className="flex gap-2 pt-2">
            {alert.status === 'active' && (
              <>
                <Button size="sm" className="flex-1">Acknowledge</Button>
                <Button size="sm" variant="outline" className="flex-1">View Details</Button>
              </>
            )}
            {alert.status === 'acknowledged' && (
              <Button size="sm" variant="outline" className="w-full">Mark Resolved</Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-8 pb-8">
      <div className="pt-4 space-y-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Alert Management</h1>
          <p className="text-muted-foreground">Monitor and respond to elephant detection alerts</p>
        </div>
        <Button className="w-full sm:w-auto">
          <Bell className="mr-2 h-4 w-4" />
          Configure Alerts
        </Button>
      </div>

      <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeAlerts.length}</div>
            <p className="text-xs text-muted-foreground">Require immediate attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Acknowledged</CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{acknowledgedAlerts.length}</div>
            <p className="text-xs text-muted-foreground">Being monitored</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Resolved</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{resolvedAlerts.length}</div>
            <p className="text-xs text-muted-foreground">Successfully handled</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="active" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 h-auto">
          <TabsTrigger value="active" className="text-xs sm:text-sm">Active ({activeAlerts.length})</TabsTrigger>
          <TabsTrigger value="acknowledged" className="text-xs sm:text-sm">Ack. ({acknowledgedAlerts.length})</TabsTrigger>
          <TabsTrigger value="resolved" className="text-xs sm:text-sm">Resolved ({resolvedAlerts.length})</TabsTrigger>
          <TabsTrigger value="settings" className="text-xs sm:text-sm">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-6">
          <div className="grid gap-4 sm:gap-6 grid-cols-1 md:grid-cols-2">
            {activeAlerts.map((alert) => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="acknowledged" className="space-y-6">
          <div className="grid gap-4 sm:gap-6 grid-cols-1 md:grid-cols-2">
            {acknowledgedAlerts.map((alert) => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="resolved" className="space-y-6">
          <div className="grid gap-4 sm:gap-6 grid-cols-1 md:grid-cols-2">
            {resolvedAlerts.map((alert) => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <div className="grid gap-4 sm:gap-6 grid-cols-1 lg:grid-cols-2">
            <Card>
              <CardHeader className="pb-6">
                <CardTitle>Notification Channels</CardTitle>
                <CardDescription>Configure how you receive alerts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <Bell className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                    <div className="min-w-0">
                      <Label htmlFor="push-notifications" className="text-sm">Push Notifications</Label>
                      <p className="text-xs text-muted-foreground">Real-time alerts</p>
                    </div>
                  </div>
                  <Switch 
                    id="push-notifications" 
                    checked={notificationsEnabled}
                    onCheckedChange={setNotificationsEnabled}
                    className="flex-shrink-0"
                  />
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <MessageSquare className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                    <div className="min-w-0">
                      <Label htmlFor="sms" className="text-sm">SMS Alerts</Label>
                      <p className="text-xs text-muted-foreground">Text message alerts</p>
                    </div>
                  </div>
                  <Switch 
                    id="sms" 
                    checked={smsEnabled}
                    onCheckedChange={setSmsEnabled}
                    className="flex-shrink-0"
                  />
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <Mail className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                    <div className="min-w-0">
                      <Label htmlFor="email" className="text-sm">Email Alerts</Label>
                      <p className="text-xs text-muted-foreground">Detailed reports</p>
                    </div>
                  </div>
                  <Switch 
                    id="email" 
                    checked={emailEnabled}
                    onCheckedChange={setEmailEnabled}
                    className="flex-shrink-0"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-6">
                <CardTitle>Emergency Contacts</CardTitle>
                <CardDescription>Primary contacts for critical alerts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="contact1" className="text-sm">Primary Contact</Label>
                  <div className="flex gap-2">
                    <Input id="contact1" placeholder="+91 98765 43210" defaultValue="+91 98765 43210" className="min-w-0" />
                    <Button size="icon" variant="outline" className="flex-shrink-0">
                      <Phone className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact2" className="text-sm">Secondary Contact</Label>
                  <div className="flex gap-2">
                    <Input id="contact2" placeholder="+91 98765 43211" defaultValue="+91 98765 43211" className="min-w-0" />
                    <Button size="icon" variant="outline" className="flex-shrink-0">
                      <Phone className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email-contact" className="text-sm">Email Contact</Label>
                  <div className="flex gap-2">
                    <Input id="email-contact" type="email" placeholder="alert@example.com" defaultValue="forest@kaziranga.gov.in" className="min-w-0" />
                    <Button size="icon" variant="outline" className="flex-shrink-0">
                      <Mail className="h-4 w-4" />
                    </Button>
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
