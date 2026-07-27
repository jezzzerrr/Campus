import { View, Text } from 'react-native';

const timetable = [
  { day: 'Monday', time: '8:00-10:00', course: 'DCIT324', venue: 'CS Lab 1' },
  { day: 'Tuesday', time: '10:00-12:00', course: 'DCIT301', venue: 'JQB 3' },
  { day: 'Wednesday', time: '12:00-14:00', course: 'DCIT306', venue: 'CS Lab 2' },
  { day: 'Thursday', time: '9:00-11:00', course: 'DCIT318', venue: 'JQB 1' },
  { day: 'Friday', time: '14:00-16:00', course: 'MATH204', venue: 'Math Dept' },
];

export default function TimetableScreen() {
  return (
    <View>
      <Text>Timetable</Text>
      {timetable.map((t, i) => (
        <Text key={i}>{t.day} {t.time} — {t.course} @ {t.venue}</Text>
      ))}
    </View>
  );
}