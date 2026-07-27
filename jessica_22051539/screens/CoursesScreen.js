import { View, Text } from 'react-native';

const courses = [
  { code: 'DCIT324', title: 'Mobile App Development', credits: 3 },
  { code: 'DCIT301', title: 'Software Engineering', credits: 3 },
  { code: 'DCIT306', title: 'Distributed Systems', credits: 3 },
  { code: 'DCIT318', title: 'Programming Paradigms', credits: 3 },
  { code: 'MATH204', title: 'Discrete Structures', credits: 2 },
];

export default function CoursesScreen() {
  return (
    <View>
      <Text>Courses</Text>
      {courses.map((c) => (
        <Text key={c.code}>{c.code} — {c.title} ({c.credits} credits)</Text>
      ))}
    </View>
  );
}