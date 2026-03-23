import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants/colors';

const AlertLogScreen = () => (
  <View style={styles.container}>
    <Text style={styles.title}>Alert Log</Text>
    <Text style={styles.subtitle}>No alerts yet (simulated data).</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundPrimary,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    color: COLORS.primaryText,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    color: COLORS.mutedText,
    textAlign: 'center',
  },
});

export default AlertLogScreen;
