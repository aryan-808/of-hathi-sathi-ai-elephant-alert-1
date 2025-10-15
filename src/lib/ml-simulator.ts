// Simulated ML Model Data and Inference Engine
export interface DetectionResult {
  id: string;
  timestamp: Date;
  imageConfidence: number;
  audioConfidence: number;
  vibrationConfidence: number;
  combinedConfidence: number;
  location: { lat: number; lng: number };
  alertTriggered: boolean;
  elephantCount: number;
  imageUrl: string;
}

export interface SensorData {
  sensorId: string;
  type: 'camera' | 'audio' | 'vibration';
  status: 'active' | 'inactive' | 'warning';
  location: string;
  lastUpdate: Date;
  batteryLevel: number;
}

export interface Alert {
  id: string;
  timestamp: Date;
  severity: 'low' | 'medium' | 'high' | 'critical';
  location: string;
  confidence: number;
  message: string;
  status: 'active' | 'acknowledged' | 'resolved';
  elephantCount: number;
}

// Simulate real-time detection
export function generateDetection(): DetectionResult {
  const imageConf = Math.random() * 0.3 + 0.6; // 0.6-0.9
  const audioConf = Math.random() * 0.4 + 0.5; // 0.5-0.9
  const vibrationConf = Math.random() * 0.35 + 0.55; // 0.55-0.9
  const combined = (imageConf + audioConf + vibrationConf) / 3;

  return {
    id: `det-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    timestamp: new Date(),
    imageConfidence: imageConf,
    audioConfidence: audioConf,
    vibrationConfidence: vibrationConf,
    combinedConfidence: combined,
    location: {
      lat: 26.2006 + (Math.random() - 0.5) * 0.1,
      lng: 92.9376 + (Math.random() - 0.5) * 0.1
    },
    alertTriggered: combined > 0.7,
    elephantCount: Math.floor(Math.random() * 5) + 1,
    imageUrl: `https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800&q=80`
  };
}

export function generateSensors(): SensorData[] {
  const locations = ['Kaziranga North', 'Kaziranga Central', 'Kaziranga South', 'Kaziranga East'];
  const sensors: SensorData[] = [];
  
  locations.forEach((location, i) => {
    sensors.push(
      {
        sensorId: `CAM-${i + 1}`,
        type: 'camera',
        status: Math.random() > 0.1 ? 'active' : 'warning',
        location,
        lastUpdate: new Date(Date.now() - Math.random() * 300000),
        batteryLevel: Math.random() * 40 + 60
      },
      {
        sensorId: `AUD-${i + 1}`,
        type: 'audio',
        status: Math.random() > 0.15 ? 'active' : 'inactive',
        location,
        lastUpdate: new Date(Date.now() - Math.random() * 300000),
        batteryLevel: Math.random() * 30 + 70
      },
      {
        sensorId: `VIB-${i + 1}`,
        type: 'vibration',
        status: 'active',
        location,
        lastUpdate: new Date(Date.now() - Math.random() * 300000),
        batteryLevel: Math.random() * 20 + 80
      }
    );
  });
  
  return sensors;
}

export function generateAlerts(count: number = 10): Alert[] {
  const locations = ['Kaziranga North', 'Kaziranga Central', 'Kaziranga South', 'Kaziranga East'];
  const severities: Alert['severity'][] = ['low', 'medium', 'high', 'critical'];
  const statuses: Alert['status'][] = ['active', 'acknowledged', 'resolved'];
  
  return Array.from({ length: count }, (_, i) => {
    const confidence = Math.random() * 0.25 + 0.7;
    return {
      id: `alert-${Date.now() - i * 60000}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date(Date.now() - i * Math.random() * 3600000),
      severity: severities[Math.floor(Math.random() * severities.length)],
      location: locations[Math.floor(Math.random() * locations.length)],
      confidence,
      message: `Elephant herd detected (${Math.floor(Math.random() * 5) + 1} individuals)`,
      status: i < 2 ? 'active' : statuses[Math.floor(Math.random() * statuses.length)],
      elephantCount: Math.floor(Math.random() * 5) + 1
    };
  });
}

export function generateHistoricalData(days: number = 7) {
  const data = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toISOString().split('T')[0],
      detections: Math.floor(Math.random() * 20) + 5,
      alerts: Math.floor(Math.random() * 10) + 2,
      avgConfidence: Math.random() * 0.15 + 0.75
    });
  }
  return data;
}