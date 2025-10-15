"use client"

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface Detection {
  id: string;
  lat: number;
  lng: number;
  timestamp: string;
  confidence: number;
  status: 'active' | 'moving' | 'cleared';
}

interface MapViewProps {
  detections: Detection[];
  mode: 'live' | 'heatmap' | 'patterns';
}

// Fix default marker icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export default function MapView({ detections, mode }: MapViewProps) {
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<L.Layer[]>([]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    // Initialize map centered on Kaziranga National Park
    const map = L.map(containerRef.current).setView([26.5774, 93.1711], 13);
    mapRef.current = map;

    // Add tile layer (OpenStreetMap)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;

    // Clear previous markers/layers
    markersRef.current.forEach(marker => mapRef.current?.removeLayer(marker));
    markersRef.current = [];

    if (mode === 'live') {
      // Add pin markers for live detections
      detections.forEach((detection) => {
        const color = detection.status === 'active' ? '#ef4444' : 
                     detection.status === 'moving' ? '#f97316' : '#22c55e';
        
        const icon = L.divIcon({
          className: 'custom-marker',
          html: `<div style="
            background-color: ${color};
            width: 24px;
            height: 24px;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            border: 2px solid white;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          ">
            <div style="
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%) rotate(45deg);
              color: white;
              font-size: 10px;
              font-weight: bold;
            ">${detection.id}</div>
          </div>`,
          iconSize: [24, 24],
          iconAnchor: [12, 24],
        });

        const marker = L.marker([detection.lat, detection.lng], { icon })
          .addTo(mapRef.current!)
          .bindPopup(`
            <div style="min-width: 150px;">
              <strong>${detection.id}</strong><br/>
              Status: ${detection.status}<br/>
              Confidence: ${(detection.confidence * 100).toFixed(0)}%<br/>
              Time: ${detection.timestamp}
            </div>
          `);
        
        markersRef.current.push(marker);
      });
    } else if (mode === 'heatmap') {
      // Add heatmap circles
      const zones = [
        { lat: 26.5850, lng: 93.1750, radius: 2000, intensity: 85, name: 'North Corridor' },
        { lat: 26.5700, lng: 93.1700, radius: 1800, intensity: 62, name: 'Central Zone' },
        { lat: 26.5650, lng: 93.1650, radius: 1500, intensity: 45, name: 'South Border' },
        { lat: 26.5800, lng: 93.1850, radius: 1200, intensity: 28, name: 'East Boundary' },
      ];

      zones.forEach((zone) => {
        const color = zone.intensity > 70 ? '#ef4444' : 
                     zone.intensity > 50 ? '#f97316' : '#22c55e';
        
        const circle = L.circle([zone.lat, zone.lng], {
          radius: zone.radius,
          color: color,
          fillColor: color,
          fillOpacity: zone.intensity / 200,
          weight: 2,
        }).addTo(mapRef.current!)
          .bindPopup(`
            <div>
              <strong>${zone.name}</strong><br/>
              Activity: ${zone.intensity}%<br/>
              Radius: ${zone.radius}m
            </div>
          `);
        
        markersRef.current.push(circle);
      });

      // Add detection points
      detections.forEach((detection) => {
        const circle = L.circleMarker([detection.lat, detection.lng], {
          radius: 8,
          fillColor: '#ef4444',
          color: '#fff',
          weight: 2,
          opacity: 1,
          fillOpacity: 0.8,
        }).addTo(mapRef.current!)
          .bindPopup(`Detection: ${detection.id}`);
        
        markersRef.current.push(circle);
      });
    } else if (mode === 'patterns') {
      // Add movement patterns with directional lines and circles
      const movements = [
        { 
          path: [[26.5850, 93.1750], [26.5800, 93.1720], [26.5750, 93.1700]], 
          name: 'Herd Alpha',
          color: '#3b82f6'
        },
        { 
          path: [[26.5700, 93.1650], [26.5750, 93.1700], [26.5800, 93.1750]], 
          name: 'Lone Bull',
          color: '#8b5cf6'
        },
        { 
          path: [[26.5650, 93.1680], [26.5700, 93.1700], [26.5750, 93.1720]], 
          name: 'Herd Beta',
          color: '#10b981'
        },
      ];

      movements.forEach((movement) => {
        // Draw path line
        const polyline = L.polyline(movement.path, {
          color: movement.color,
          weight: 3,
          opacity: 0.7,
          dashArray: '10, 10',
        }).addTo(mapRef.current!)
          .bindPopup(`<strong>${movement.name}</strong><br/>Movement trajectory`);
        
        markersRef.current.push(polyline);

        // Add circles along the path
        movement.path.forEach((point, index) => {
          const circle = L.circle(point, {
            radius: 300 - (index * 80),
            color: movement.color,
            fillColor: movement.color,
            fillOpacity: 0.3 - (index * 0.1),
            weight: 2,
          }).addTo(mapRef.current!);
          
          markersRef.current.push(circle);

          // Add marker at current position (last point)
          if (index === movement.path.length - 1) {
            const marker = L.circleMarker(point, {
              radius: 10,
              fillColor: movement.color,
              color: '#fff',
              weight: 3,
              opacity: 1,
              fillOpacity: 0.9,
            }).addTo(mapRef.current!)
              .bindPopup(`<strong>${movement.name}</strong><br/>Current location`);
            
            markersRef.current.push(marker);
          }
        });
      });
    }
  }, [detections, mode]);

  return <div ref={containerRef} className="w-full h-full" />;
}