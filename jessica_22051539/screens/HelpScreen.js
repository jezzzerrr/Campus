import { View, Text } from 'react-native';

const faqs = [
  { q: 'How do I reset my password?', a: 'Go to Settings > Account > Reset Password.' },
  { q: 'How do I contact my advisor?', a: 'Use the Courses tab to find advisor contacts.' },
  { q: 'Where do I find my timetable?', a: 'Check the Timetable tab in the dashboard.' },
];

export default function HelpScreen() {
  return (
    <View>
      <Text>Help & Support</Text>
      {faqs.map((f, i) => (
        <View key={i}>
          <Text>Q: {f.q}</Text>
          <Text>A: {f.a}</Text>
        </View>
      ))}
    </View>
  );
}