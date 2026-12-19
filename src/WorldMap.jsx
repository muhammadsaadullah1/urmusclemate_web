import { useEffect, useState } from 'react';

import worldMap from './world-map-paths.json';
import { useI18n } from './i18n.jsx';

const MAP_ENDPOINT = 'https://gpvithryqrakejjppvdp.supabase.co/functions/v1/public-map';

function project(latitude, longitude) {
  return {
    x: ((longitude + 180) / 360) * 1000,
    y: ((90 - latitude) / 180) * 500,
  };
}

function initials(name) {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('') || '?'
  );
}

export default function WorldMap() {
  const { t } = useI18n();
  const [pins, setPins] = useState([]);
  const [status, setStatus] = useState('loading');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setStatus('loading');
    fetch(MAP_ENDPOINT)
      .then((response) => {
        if (!response.ok) throw new Error('Could not load the map.');
        return response.json();
      })
      .then((payload) => {
        if (!active) return;
        setPins(Array.isArray(payload.pins) ? payload.pins : []);
        setStatus('ready');
      })
      .catch(() => {
        if (active) setStatus('error');
      });
    return () => {
      active = false;
    };
  }, [attempt]);

  return (
    <div className="worldMap">
      <div className="worldMapCanvas">
        <svg viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
          {worldMap.paths.map((path, index) => (
            <path key={index} d={path} />
          ))}
        </svg>
        {pins.map((pin) => {
          const point = project(pin.latitude, pin.longitude);
          return (
            <div
              className="worldMapPin"
              key={`${pin.username}-${pin.rank}`}
              style={{ left: `${(point.x / 1000) * 100}%`, top: `${(point.y / 500) * 100}%` }}
              title={`${pin.username} · worldwide rank #${pin.rank}`}>
              <div
                className="worldMapAvatar"
                style={pin.avatarUrl ? { backgroundImage: `url("${pin.avatarUrl}")` } : undefined}>
                <span>{initials(pin.username)}</span>
              </div>
              <span className="worldMapRank">#{pin.rank}</span>
            </div>
          );
        })}
        {status === 'loading' ? <p className="worldMapMessage">{t('Loading markers…')}</p> : null}
        {status === 'error' ? (
          <div className="worldMapMessage">
            <p>{t('Could not load the map markers.')}</p>
            <button type="button" className="textButton" onClick={() => setAttempt((n) => n + 1)}>
              {t('Retry')}
            </button>
          </div>
        ) : null}
        {status === 'ready' && pins.length === 0 ? (
          <p className="worldMapMessage">{t('No one has turned on map sharing yet.')}</p>
        ) : null}
      </div>
      <div className="worldMapMeta">
        <span>{pins.length > 0 ? t(pins.length === 1 ? '{count} opted-in marker' : '{count} opted-in markers').replace('{count}', String(pins.length)) : t('Opt-in markers only')}</span>
        <span>{t('Map data: Natural Earth · self-hosted')}</span>
      </div>
    </div>
  );
}
