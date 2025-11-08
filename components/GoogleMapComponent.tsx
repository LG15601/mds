// This component has been updated to use OpenStreetMap via Leaflet
// to provide a map display without requiring an API key.
declare const L: any;

import React, { useEffect, useRef } from 'react';
import type { Technician, Job } from '../types';

interface GoogleMapComponentProps {
  technicians: Technician[];
  jobs: Job[];
  route?: Job[]; // Optional route to display
}

const GoogleMapComponent: React.FC<GoogleMapComponentProps> = ({ technicians, jobs, route }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any | null>(null);
  const layerGroup = useRef<any | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;
    
    if (typeof L === 'undefined') {
        console.error("Leaflet is not loaded. Please check the script tags in index.html");
        if(mapRef.current) {
            mapRef.current.innerHTML = '<div class="w-full h-full flex items-center justify-center bg-red-100 text-red-700 p-4 text-center">Impossible de charger la carte. Vérifiez les scripts Leaflet dans `index.html`.</div>';
        }
        return;
    }
    
    // Initialize map only once
    if (!mapInstance.current) {
      const map = L.map(mapRef.current, { zoomControl: false }).setView([45.05, 2.7], 9); // Centered on Cantal
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager_labels_under/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
      }).addTo(map);
      L.control.zoom({ position: 'bottomright' }).addTo(map);
      mapInstance.current = map;
      layerGroup.current = L.layerGroup().addTo(map);
    }

    const map = mapInstance.current;
    const layers = layerGroup.current;
    
    // Clear previous layers
    layers.clearLayers();

    if (route && route.length > 0) {
      // Draw optimized route
      const routePoints = route.map(job => [job.location.lat, job.location.lng]);
      const polyline = L.polyline(routePoints, { color: '#5073FF', weight: 5, opacity: 0.8 }).addTo(layers);
      
      map.fitBounds(polyline.getBounds().pad(0.1));

      // Add numbered markers for the route
      route.forEach((job, index) => {
        const icon = L.divIcon({
          className: 'leaflet-numbered-icon',
          html: `<div class="w-8 h-8 bg-bleu-nuit text-white rounded-full flex items-center justify-center font-bold text-sm border-2 border-white shadow-lg">${index + 1}</div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16]
        });
        const marker = L.marker([job.location.lat, job.location.lng], { icon }).addTo(layers);
        marker.bindPopup(`
          <div>
            <strong>Étape ${index + 1}: ${job.customerName}</strong><br/>
            Problème: ${job.issue}<br/>
            Priorité: ${job.priority}
          </div>
        `);
      });

      // Add technician marker for the route
      const technician = technicians.find(t => route.some(j => j.assignedTechnicianId === t.id));
      if (technician) {
         const icon = L.divIcon({
            className: 'leaflet-div-icon',
            html: `<img src="${technician.avatar}" class="w-10 h-10 rounded-full border-2 border-accent-bleu shadow-xl" />`,
            iconSize: [40, 40],
            iconAnchor: [20, 20]
          });
          L.marker([technician.location.lat, technician.location.lng], { icon, zIndexOffset: 1000 }).addTo(layers)
           .bindPopup(`<strong>${technician.name}</strong><br/>En tournée`);
      }

    } else {
      // Default behavior: show all technicians and jobs
      technicians.forEach((tech) => {
        const statusColor = tech.status === 'available' ? '#22c55e' : tech.status === 'on-job' ? '#f59e0b' : '#6b7280';
        const icon = L.divIcon({
          className: 'leaflet-div-icon',
          html: `<div style="background-color:${statusColor};" class="w-4 h-4 rounded-full border-2 border-white shadow-md"></div>`,
          iconSize: [16, 16],
          iconAnchor: [8, 8]
        });
        L.marker([tech.location.lat, tech.location.lng], { icon }).addTo(layers)
         .bindPopup(`<strong>${tech.name}</strong><br/>Statut: ${tech.status}`);
      });

      jobs.forEach((job) => {
        const priorityColor = job.priority === 'urgent' ? '#ef4444' : job.priority === 'high' ? '#f97316' : '#eab308';
        const icon = L.divIcon({
          className: 'leaflet-div-icon',
          html: `<div style="color: ${priorityColor};"><svg viewBox="0 0 24 24" class="w-8 h-8 drop-shadow-lg"><path fill="currentColor" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path></svg></div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 32],
          popupAnchor: [0, -32]
        });
        L.marker([job.location.lat, job.location.lng], { icon }).addTo(layers)
         .bindPopup(`<strong>Client: ${job.customerName}</strong><br/>Problème: ${job.issue}`);
      });
    }
    
  }, [technicians, jobs, route]);

  // Cleanup map instance on component unmount
  useEffect(() => {
    return () => {
        if (mapInstance.current) {
            mapInstance.current.remove();
            mapInstance.current = null;
        }
    };
  }, []);

  return <div ref={mapRef} className="w-full h-full z-10" />;
};

export default GoogleMapComponent;
