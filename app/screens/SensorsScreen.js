import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants/colors';

const SensorsScreen = () => (
  <View style={styles.container}>
    <Text style={styles.title}>Sensors</Text>
    <Text style={styles.subtitle}>Live sensor data will appear here.</Text>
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

export default SensorsScreen;
