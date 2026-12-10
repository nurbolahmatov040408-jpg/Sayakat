import { useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { type RouteItem } from '@/data/routes';
import { useApp } from '@/context/AppContext';
import { Car, Route as RouteIcon } from 'lucide-react';

const mainIcon = L.divIcon({
  className: '',
  html: `<div style="width:22px;height:22px;border-radius:9999px;background:#C8102E;border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35)"></div>`,
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

const startIcon = L.divIcon({
  className: '',
  html: `<div style="width:22px;height:22px;border-radius:9999px;background:#15803d;border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35)"></div>`,
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

interface OsrmRoute {
  distance: number; // meters
  duration: number; // seconds
  coordinates: [number, number][]; // [lat, lng]
}

const OSRM_TIMEOUT_MS = 3000;

function fetchOsrmRoute(
  start: { lat: number; lng: number },
  end: { lat: number; lng: number }
): Promise<OsrmRoute> {
  const url = `https://router.project-osrm.org/route/v1/driving/${start.lng},${start.lat};${end.lng},${end.lat}?overview=full&geometries=geojson`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), OSRM_TIMEOUT_MS);
  return fetch(url, { signal: ctrl.signal })
    .then((res) => {
      if (!res.ok) throw new Error(`OSRM HTTP ${res.status}`);
      return res.json();
    })
    .then((data) => {
      const route = data?.routes?.[0];
      if (!route?.geometry?.coordinates?.length) throw new Error('OSRM: empty route');
      return {
        distance: route.distance,
        duration: route.duration,
        coordinates: route.geometry.coordinates.map(([lng, lat]: [number, number]) => [lat, lng] as [number, number]),
      };
    })
    .finally(() => clearTimeout(timer));
}

function FitBounds({ positions }: { positions: [number, number][] }) {
  const map = useMap();
  useEffect(() => {
    if (positions.length >= 2) map.fitBounds(L.latLngBounds(positions).pad(0.12));
  }, [map, positions]);
  return null;
}

export default function RouteMap({ route }: { route: RouteItem }) {
  const { lang, t } = useApp();
  const start = route.startHub.coords;
  const end = route.coords;

  const [osrm, setOsrm] = useState<OsrmRoute | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    setOsrm(null);
    setFailed(false);
    fetchOsrmRoute(start, end)
      .then((r) => {
        if (alive) setOsrm(r);
      })
      .catch(() => {
        if (alive) setFailed(true);
      });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route.id]);

  const fallbackPositions = useMemo(
    () => [
      [start.lat, start.lng] as [number, number],
      ...route.roadWaypoints.map((w) => [w.lat, w.lng] as [number, number]),
      [end.lat, end.lng] as [number, number],
    ],
    [route.id] // eslint-disable-line react-hooks/exhaustive-deps
  );

  const positions = osrm ? osrm.coordinates : fallbackPositions;

  const distanceKm = osrm ? osrm.distance / 1000 : estimateFallbackDistance(positions);
  const durationMin = osrm
    ? osrm.duration / 60
    : (distanceKm / 55) * 60; // ~55 km/h average on KR mountain roads

  return (
    <div>
      <div className="overflow-hidden rounded-2xl ring-1 ring-brand-navy/10" style={{ height: 320 }}>
        <MapContainer bounds={L.latLngBounds(fallbackPositions).pad(0.12)} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
          <FitBounds positions={positions} />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Polyline
            positions={positions}
            pathOptions={{ color: '#C8102E', weight: 4, opacity: 0.85, lineCap: 'round' }}
          />
          <Polyline
            positions={positions}
            pathOptions={{ color: '#F9C80E', weight: 1.5, opacity: 0.6, dashArray: '6 10' }}
          />
          <Marker position={[start.lat, start.lng]} icon={startIcon}>
            <Popup>{`${t('map.start')}: ${route.startHub.name[lang]}`}</Popup>
          </Marker>
          <Marker position={[end.lat, end.lng]} icon={mainIcon}>
            <Popup>{route.name[lang]}</Popup>
          </Marker>
        </MapContainer>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="card flex items-center gap-3 p-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-red/10 text-brand-red">
            <RouteIcon size={17} aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="text-xs text-brand-navy/60">{t('map.distance')}</p>
            <p className="text-sm font-bold text-brand-navy">
              {distanceKm < 10 ? distanceKm.toFixed(1) : Math.round(distanceKm).toLocaleString(lang === 'en' ? 'en-US' : 'ru-RU')} {t('map.km')}
            </p>
          </div>
        </div>
        <div className="card flex items-center gap-3 p-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-gold/25 text-brand-navy">
            <Car size={17} aria-hidden />
          </span>
          <div className="min-w-0">
            <p className="text-xs text-brand-navy/60">{t('map.driveTime')}</p>
            <p className="text-sm font-bold text-brand-navy">≈ {formatDriveTime(durationMin, lang)}</p>
          </div>
        </div>
      </div>

      <p className="mt-2 text-center text-[11px] text-brand-navy/50">
        {t('map.start')}: {route.startHub.name[lang]}
      </p>
    </div>
  );
}

function estimateFallbackDistance(positions: [number, number][]): number {
  let meters = 0;
  for (let i = 1; i < positions.length; i++) {
    meters += L.latLng(positions[i - 1]).distanceTo(L.latLng(positions[i]));
  }
  return (meters / 1000) * 1.25; // road winding factor over straight segments
}

function formatDriveTime(minutes: number, lang: 'ky' | 'ru' | 'en'): string {
  const total = Math.max(5, Math.round(minutes / 5) * 5);
  const h = Math.floor(total / 60);
  const m = total % 60;
  const units = lang === 'ky' ? { hour: 'саат', minute: 'мин' } : lang === 'ru' ? { hour: 'ч', minute: 'мин' } : { hour: 'hr', minute: 'min' };
  if (h === 0) return `${m} ${units.minute}`;
  if (m === 0) return `${h} ${units.hour}`;
  return `${h} ${units.hour} ${m} ${units.minute}`;
}
