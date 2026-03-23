// useSensorSimulation.js
import { useEffect, useRef, useState } from 'react';

const CONTAINER_DEPTH = 40;
const HEIGHT_CAUTION = 10;
const HEIGHT_WARNING = 20;
const HEIGHT_DANGER = 30;
const FLOW_ELEVATED = 2.0;
const FLOW_HIGH = 5.0;
const FLOW_SURGE = 10.0;
const LEVEL_WET = 100;

function getStatus(heightCm, flowLpm, waterRaw) {
	if (heightCm >= HEIGHT_DANGER) return { status: 'danger', color: '#ff4d4d' };
	if (heightCm >= HEIGHT_WARNING) return { status: 'warning', color: '#f5a623' };
	if (heightCm >= HEIGHT_CAUTION) return { status: 'caution', color: '#f5a623' };
	if (flowLpm >= FLOW_SURGE) return { status: 'warning', color: '#f5a623' };
	if (flowLpm >= FLOW_HIGH) return { status: 'caution', color: '#f5a623' };
	if (waterRaw > LEVEL_WET) return { status: 'caution', color: '#f5a623' };
	return { status: 'safe', color: '#1de4b4' };
}

export default function useSensorSimulation() {
	const [data, setData] = useState({
		distanceCm: CONTAINER_DEPTH,
		waterHeightCm: 0,
		waterRaw: 0,
		flowLpm: 0,
		levelPct: 0,
		floatTripped: false,
		status: 'safe',
		statusColor: '#1de4b4',
	});
	const t = useRef(0);
	const previousHeight = useRef(0);

	useEffect(() => {
		const interval = setInterval(() => {
			t.current += 1.5;

			// Simulate rise/fall around current water height
			const period = 30;
			const base = Math.sin((2 * Math.PI * t.current) / period);
			const noise = (Math.random() - 0.5) * 4;

			// Simulated current height (0 - CONTAINER_DEPTH)
			const heightCm = Math.max(0, Math.min(CONTAINER_DEPTH, 20 + 16 * base + noise));
			const distanceCm = CONTAINER_DEPTH - heightCm;

			// Simulated sensor raw value (MCP3008-like as analog read 0-1023)
			const waterRaw = Math.round((heightCm / CONTAINER_DEPTH) * 1023 + (Math.random() - 0.5) * 20);

			// Simulated flow rate influenced by rising water
			let flowLpm = 1.5 + (heightCm / CONTAINER_DEPTH) * 12 + (Math.random() - 0.5) * 2;
			flowLpm = Math.max(0, Math.min(20, flowLpm));

			// Determine status using hardware thresholds + flow overrides
			const { status, color } = getStatus(heightCm, flowLpm, waterRaw);

			// Estimate time to danger like in Arduino
			const riseRate = (heightCm - previousHeight.current) / 1.5; // cm per second
			let timeToDangerMins = -1;
			if (riseRate > 0.0001 && heightCm < HEIGHT_DANGER) {
				const cmRemaining = HEIGHT_DANGER - heightCm;
				timeToDangerMins = (cmRemaining / riseRate) / 60;
			}

			previousHeight.current = heightCm;

			setData({
				distanceCm: Math.round(distanceCm * 10) / 10,
				waterHeightCm: Math.round(heightCm * 10) / 10,
				waterRaw: Math.max(0, Math.min(1023, waterRaw)),
				flowLpm: Math.round(flowLpm * 10) / 10,
				levelPct: Math.round((heightCm / CONTAINER_DEPTH) * 100),
				floatTripped: waterRaw > 700,
				status,
				statusColor: color,
				timeToDangerMins: Math.max(-1, Math.round(timeToDangerMins * 10) / 10),
			});
		}, 1500);

		return () => clearInterval(interval);
	}, []);

	return data;
}

