import { useEffect } from 'react';
import { CircleMarker, MapContainer, Popup, TileLayer, useMap } from 'react-leaflet';
import type { Language } from '../types';

type Point = { id: string; name: string; latitude: number; longitude: number; detail: string };

function Bounds({ points }: { points: Point[] }) {
  const map = useMap();
  useEffect(() => {
    if (points.length) map.fitBounds(points.map(point => [point.latitude, point.longitude]), { padding: [24, 24], maxZoom: 16 });
  }, [map, points]);
  return null;
}

export function AmenityExpansionMap({ points, language }: { points: Point[]; language: Language }) {
  return <div className="expansion-map" aria-label={language === 'zh' ? '來源點位地圖' : 'Source location map'}>
    <MapContainer center={[25.0478, 121.5319]} zoom={12} scrollWheelZoom={false}>
      <TileLayer attribution="&copy; OpenStreetMap contributors" url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Bounds points={points} />
      {points.map(point => <CircleMarker key={point.id} center={[point.latitude, point.longitude]} radius={7} pathOptions={{ color: '#08756d', fillOpacity: 0.8 }}><Popup><strong>{point.name}</strong><p>{point.detail}</p></Popup></CircleMarker>)}
    </MapContainer>
  </div>;
}
