import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Launch from '../pages/launch';
import Home from '../pages/home';
import Detail from '../pages/detail';
import Liste from '../pages/liste';

const Stack = createNativeStackNavigator();

const MainRoutes = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Launch"
        component={Launch}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Home"
        component={Home}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Detail"
        component={Detail}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Liste"
        component={Liste}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};
export default MainRoutes;
