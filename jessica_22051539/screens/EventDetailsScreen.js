import { View, Text, Button } from 'react-native';

export default function EventDetailsScreen({ route, navigation }) {
  const { event } = route.params;
  return (
    <View>
      <Text>{event.title}</Text>
      <Text>{event.date}</Text>
      <Text>{event.description}</Text>
      <Button title="Back" onPress={() => navigation.goBack()} />
    </View>
  );
}