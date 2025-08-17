import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import TasksListScreen from '../screens/TasksListScreen';
import WeatherScreen from '../screens/WeatherScreen';
import NewsTabs from './NewsTabs';
import NotesTabs from './NotesTabs';
import TasksTabs from './TasksTabs';

export type HomeStackParamList = {
  Home: undefined;
  Notes: undefined;
  Tasks: undefined;
  WeatherScreen: undefined;
  News: undefined;
};

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeStack({
  setIsLoggedIn,
}: {
  setIsLoggedIn: (val: boolean) => void;
}) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home">
        {() => <HomeScreen setIsLoggedIn={setIsLoggedIn} />}
      </Stack.Screen>
      <Stack.Screen name="Notes" component={NotesTabs} />

      <Stack.Screen name="Tasks" component={TasksTabs} />
      <Stack.Screen name="WeatherScreen" component={WeatherScreen} />
      <Stack.Screen name="News" component={NewsTabs} />
    </Stack.Navigator>
  );
}
