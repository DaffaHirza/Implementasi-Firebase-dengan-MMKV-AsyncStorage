// index.js
import { NavigationContainer } from '@react-navigation/native';
import { AppRegistry } from 'react-native';
import App from '../(tabs)/app.js';
import { name as appName } from '../../app.json';

const AppWithNavigation = () => {
  return (
    <NavigationContainer>
      <App />
    </NavigationContainer>
  );
};

AppRegistry.registerComponent(appName, () => AppWithNavigation);