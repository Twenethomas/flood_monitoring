import Ionicons from '@expo/vector-icons/Ionicons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AlertLogScreen from './app/screens/AlertLogScreen';
import DashboardScreen from './app/screens/DashboardScreen';
import ProjectInfoScreen from './app/screens/ProjectInfoScreen';
import SensorsScreen from './app/screens/SensorsScreen';
import TimelineScreen from './app/screens/TimelineScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  const [useHardware, setUseHardware] = useState(false);

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <View style={styles.modeBar}>
        <Text style={styles.modeText}>Mode: {useHardware ? 'Hardware' : 'Simulation'}</Text>
        <Pressable onPress={() => setUseHardware((v) => !v)} style={styles.modeButton}>
          <Text style={styles.modeButtonText}>{useHardware ? 'Switch to Sim' : 'Switch to HW'}</Text>
        </Pressable>
      </View>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarStyle: { backgroundColor: '#111720', borderTopColor: '#18202e' },
            tabBarActiveTintColor: '#1de4b4',
            tabBarInactiveTintColor: '#6b7a94',
            tabBarIcon: ({ color, size }) => {
              let iconName;
              if (route.name === 'Dashboard') iconName = 'home';
              else if (route.name === 'Sensors') iconName = 'pulse';
              else if (route.name === 'Alert Log') iconName = 'notifications';
              else if (route.name === 'Project Info') iconName = 'information-circle';
              else if (route.name === 'Timeline') iconName = 'calendar';
              return <Ionicons name={iconName} size={size} color={color} />;
            },
          })}
        >
          <Tab.Screen name="Dashboard">
            {() => <DashboardScreen useHardware={useHardware} />}
          </Tab.Screen>
          <Tab.Screen name="Sensors">
            {() => <SensorsScreen useHardware={useHardware} />}
          </Tab.Screen>
          <Tab.Screen name="Alert Log">
            {() => <AlertLogScreen useHardware={useHardware} />}
          </Tab.Screen>
          <Tab.Screen name="Project Info" component={ProjectInfoScreen} />
          <Tab.Screen name="Timeline" component={TimelineScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  modeBar: {
    backgroundColor: '#111720',
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modeText: {
    color: '#e8edf5',
    fontWeight: 'bold',
  },
  modeButton: {
    backgroundColor: '#1de4b4',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  modeButtonText: {
    color: '#0a0e14',
    fontWeight: 'bold',
  },
});

