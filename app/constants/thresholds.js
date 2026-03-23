// Sensor threshold values for Smart Flood & Drain Monitor
export const THRESHOLDS = {
  ultrasonic: {
    safe: 30, // cm
    warning: 15, // cm
  },
  waterLevel: {
    dry: 300, // raw
    wet: 600, // raw
    high: 600, // raw
  },
  flow: {
    normal: 8, // L/min
    high: 15, // L/min
  },
  floatSwitch: {
    tripped: 700, // raw
  },
};
