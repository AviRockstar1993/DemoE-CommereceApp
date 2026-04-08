import { StyleSheet, Text } from 'react-native';
import BottomNav from './src/navigation/BottomNav';
import { NavigationContainer } from '@react-navigation/native';
import { enableScreens } from 'react-native-screens';
import MainNav from './src/navigation/MainNav';

const App = () => {
  enableScreens();
  return <MainNav />;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default App;
