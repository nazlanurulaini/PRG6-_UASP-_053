import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


import PeopleScreen from './src/screens/PeopleScreen';
import FormPeopleScreen from './src/screens/FormPeopleScreen';
import TrackerScreen from './src/screens/TrackerScreen';
import FormTrackerScreen from './src/screens/FormTrackerScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="People">
        <Stack.Screen
          name="People"
          component={PeopleScreen}
          options={{ title: 'Data Teman' }}
        />
        <Stack.Screen
          name="FormPeople"
          component={FormPeopleScreen}
          options={{ title: 'Form Teman' }}
        />
        <Stack.Screen
          name="Tracker"
          component={TrackerScreen}
          options={{ title: 'Riwayat Lokasi' }}
        />
        <Stack.Screen
          name="FormTracker"
          component={FormTrackerScreen}
          options={{ title: 'Tambah Lokasi' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}