import { useContext } from 'react';
import { View, Text, Button } from 'react-native';
import { ProfileContext } from '../context/ProfileContext';

export default function ProfileScreen({ navigation }) {
  const { profile } = useContext(ProfileContext);

  return (
    <View>
      <Text>Name: {profile.name}</Text>
      <Text>Index: {profile.index}</Text>
      <Text>Programme: {profile.programme}</Text>
      <Text>Level: {profile.level}</Text>
      <Text>Bio: {profile.bio}</Text>
      <Button
        title="Edit Profile"
        onPress={() =>
          navigation.navigate('EditProfile', {
            name: profile.name,
            bio: profile.bio,
            programme: profile.programme,
          })
        }
      />
    </View>
  );
}