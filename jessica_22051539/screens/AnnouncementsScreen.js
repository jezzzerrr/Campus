import { View, Text } from 'react-native';

const data = [
  { id: '1', title: 'Exams Timetable Released', date: '2026-07-20', text: 'Check the portal for your exam schedule.' },
  { id: '2', title: 'Library Extended Hours', date: '2026-07-21', text: 'Library open 24hrs during exam week.' },
  { id: '3', title: 'SRC Elections', date: '2026-07-22', text: 'Voting opens next Monday.' },
  { id: '4', title: 'Wifi Maintenance', date: '2026-07-23', text: 'Campus wifi down 2am-4am Saturday.' },
  { id: '5', title: 'Career Fair', date: '2026-07-25', text: 'Annual career fair at the Great Hall.' },
];

export default function AnnouncementsScreen() {
  return (
    <View>
      <Text>Announcements</Text>
      {data.map((a) => (
        <View key={a.id}>
          <Text>{a.title} — {a.date}</Text>
          <Text>{a.text}</Text>
        </View>
      ))}
    </View>
  );
}