import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants/colors';
import { FLOW_ELEVATED, FLOW_HIGH } from '../constants/thresholds';
import useHardwareSensor from '../hooks/useHardwareSensor';
import useSensorSimulation from '../hooks/useSensorSimulation';

const Stat = ({ label, value, unit, color }) => (
  <View style={[styles.statBox, color ? { borderColor: color, borderWidth: 1 } : null]}>
    <Text style={styles.statLabel}>{label}</Text>
    <Text style={[styles.statValue, color && { color }]}>
      {value}
      {unit && <Text style={styles.statUnit}> {unit}</Text>}
    </Text>
  </View>
);

const DashboardScreen = ({ useHardware = false }) => {
  const simData = useSensorSimulation();
  const { data: hardwareData, error } = useHardwareSensor();
  const data = useHardware ? hardwareData : simData;

  return (
    <View style={styles.container}>
      {useHardware && error ? (
        <Text style={styles.errorText}>Hardware API error: {error}</Text>
      ) : null}
      <Text style={styles.title}>Flood & Drain Dashboard</Text>
      <View style={[styles.statusBox, { backgroundColor: data.statusColor + '22', borderColor: data.statusColor }]}> 
        <Text style={[styles.statusText, { color: data.statusColor }]}>Status: {data.status.toUpperCase()}</Text>
        <Text style={styles.subText}>Trend: {data.timeToDangerMins > 0 ? `${data.timeToDangerMins} min to danger` : 'stable'}</Text>
      </View>
      <View style={styles.statsRow}>
        <Stat label="Water Height" value={data.waterHeightCm} unit="cm" color={(data.waterHeightCm >= 30 ? COLORS.red : data.waterHeightCm >= 20 ? COLORS.amber : COLORS.teal)} />
        <Stat label="Distance" value={data.distanceCm} unit="cm" />
      </View>
      <View style={styles.statsRow}>
        <Stat label="Flow Rate" value={data.flowLpm} unit="L/min" color={data.flowLpm >= FLOW_HIGH ? COLORS.red : data.flowLpm >= FLOW_ELEVATED ? COLORS.amber : COLORS.teal} />
        <Stat label="Float Switch" value={data.floatTripped ? 'TRIPPED' : 'OK'} color={data.floatTripped ? COLORS.red : COLORS.teal} />
      </View>
      <View style={styles.statsRow}>
        <Stat label="Raw Sensor" value={data.waterRaw} />
        <Stat label="Level" value={data.levelPct} unit="%" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundPrimary,
    padding: 20,
    justifyContent: 'flex-start',
  },
  title: {
    color: COLORS.primaryText,
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 18,
    textAlign: 'center',
  },
  statusBox: {
    borderWidth: 2,
    borderRadius: 12,
    padding: 14,
    marginBottom: 18,
    alignItems: 'center',
  },
  statusText: {
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  subText: {
    marginTop: 4,
    color: COLORS.mutedText,
    fontSize: 12,
  },
  errorText: {
    color: '#ff4d4d',
    marginBottom: 8,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.backgroundSecondary,
    borderRadius: 10,
    marginHorizontal: 6,
    padding: 14,
    alignItems: 'center',
  },
  statLabel: {
    color: COLORS.mutedText,
    fontSize: 14,
    marginBottom: 4,
  },
  statValue: {
    color: COLORS.primaryText,
    fontSize: 20,
    fontWeight: 'bold',
  },
  statUnit: {
    color: COLORS.mutedText,
    fontSize: 14,
    fontWeight: 'normal',
  },
});

export default DashboardScreen;
