import { View, Text, TouchableOpacity } from 'react-native';

const events = [
  { id: '1', title: 'Freshers Night', date: '2026-08-01', description: 'Welcome party for new students.' },
  { id: '2', title: 'Hackathon 2026', date: '2026-08-05', description: '24hr coding competition at the CS dept.' },
  { id: '3', title: 'Career Talk', date: '2026-08-08', description: 'Industry professionals share advice.' },
  { id: '4', title: 'Sports Gala', date: '2026-08-10', description: 'Inter-hall sporting competitions.' },
  { id: '5', title: 'Cultural Night', date: '2026-08-15', description: 'Showcasing student talents.' },
];

export default function FeedScreen({ navigation }) {
  return (
    <View>
      <Text>Feed</Text>
      {events.map((e) => (
        <TouchableOpacity key={e.id} onPress={() => navigation.navigate('EventDetails', { event: e })}>
          <Text>{e.title} — {e.date}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}