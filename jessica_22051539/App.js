import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import RootStack from './navigation/RootStack';
import { ProfileProvider } from './context/ProfileContext';

export default function App() {
  return (
    <ProfileProvider>
      <NavigationContainer>
        <RootStack />
      </NavigationContainer>
    </ProfileProvider>
  );
}