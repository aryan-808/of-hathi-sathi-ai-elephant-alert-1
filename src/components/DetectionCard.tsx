"use client"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Camera, Volume2, Activity } from 'lucide-react';
import type { DetectionResult } from '@/lib/ml-simulator';

interface DetectionCardProps {
  detection: DetectionResult;
}

export default function DetectionCard({ detection }: DetectionCardProps) {
  return (
    <Card className={detection.alertTriggered ? 'border-destructive' : ''}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="text-sm font-medium">
            Detection #{detection.id.slice(-8)}
          </CardTitle>
          {detection.alertTriggered && (
            <Badge variant="destructive">Alert Triggered</Badge>
          )}
        </div>
        <p className="text-xs text-muted-foreground">
          {detection.timestamp.toLocaleString()}
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Camera className="h-4 w-4 text-blue-500" />
              <span>Image Model</span>
            </div>
            <span className="font-medium">{(detection.imageConfidence * 100).toFixed(1)}%</span>
          </div>
          <Progress value={detection.imageConfidence * 100} className="h-2" />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Volume2 className="h-4 w-4 text-green-500" />
              <span>Audio Model</span>
            </div>
            <span className="font-medium">{(detection.audioConfidence * 100).toFixed(1)}%</span>
          </div>
          <Progress value={detection.audioConfidence * 100} className="h-2" />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-purple-500" />
              <span>Vibration Model</span>
            </div>
            <span className="font-medium">{(detection.vibrationConfidence * 100).toFixed(1)}%</span>
          </div>
          <Progress value={detection.vibrationConfidence * 100} className="h-2" />
        </div>

        <div className="pt-2 border-t">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Combined Confidence</span>
            <span className={`text-lg font-bold ${detection.combinedConfidence > 0.7 ? 'text-destructive' : 'text-green-500'}`}>
              {(detection.combinedConfidence * 100).toFixed(1)}%
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {detection.elephantCount} elephant{detection.elephantCount > 1 ? 's' : ''} detected
          </p>
        </div>
      </CardContent>
    </Card>
  );
}