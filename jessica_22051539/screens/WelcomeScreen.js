import { View, Text, Button } from 'react-native';

export default function WelcomeScreen({ navigation }) {
  return (
    <View>
      <Text>Campus Connect</Text>
      <Button title="Get Started" onPress={() => navigation.navigate('Main')} />
    </View>
  );
}