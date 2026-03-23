import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants/colors';

const ProjectInfoScreen = () => (
  <View style={styles.container}>
    <Text style={styles.title}>Project Info</Text>
    <Text style={styles.subtitle}>Smart Flood & Drain Monitor (React Native/Expo)</Text>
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

export default ProjectInfoScreen;
