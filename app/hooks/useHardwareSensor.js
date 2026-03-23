import { useEffect, useState } from 'react';

// Replace with your server URL / IP
const SENSOR_API_URL = 'http://192.168.4.1:3000/api/sensor';

const getFallbackData = () => ({
  distanceCm: 40,
  waterHeightCm: 0,
  waterRaw: 0,
  flowLpm: 0,
  levelPct: 0,
  floatTripped: false,
  status: 'safe',
  statusColor: '#1de4b4',
  timeToDangerMins: -1,
});

export default function useHardwareSensor() {
  const [data, setData] = useState(getFallbackData());
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const fetchData = async () => {
      try {
        const response = await fetch(SENSOR_API_URL, { method: 'GET' });
        if (!response.ok) throw new Error(`API ${response.status}`);
        const payload = await response.json();

        if (cancelled) return;

        setData({
          distanceCm: payload.distanceCm ?? payload.distance ?? 0,
          waterHeightCm: payload.waterHeightCm ?? payload.waterHeight ?? 0,
          waterRaw: payload.waterRaw ?? 0,
          flowLpm: payload.flowLpm ?? 0,
          levelPct: payload.levelPct ?? 0,
          floatTripped: payload.floatTripped ?? false,
          status: payload.status ?? 'unknown',
          statusColor: payload.statusColor ?? '#1de4b4',
          timeToDangerMins: payload.timeToDangerMins ?? -1,
        });
        setError(null);
      } catch (err) {
        if (cancelled) return;
        setError(err.message);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 2000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  return { data, error };
}
