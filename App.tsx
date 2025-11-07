/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import {StatusBar} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import MainRoutes from './routes/main';

const App = () => {
  return (
    <NavigationContainer>
       <StatusBar hidden={true} />
       <MainRoutes />
    </NavigationContainer>);
};
      
export default App;
