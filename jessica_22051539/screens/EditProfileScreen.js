import { useContext, useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import { ProfileContext } from '../context/ProfileContext';

export default function EditProfileScreen({ navigation, route }) {
  const { setProfile } = useContext(ProfileContext);
  const [name, setName] = useState(route.params?.name ?? '');
  const [bio, setBio] = useState(route.params?.bio ?? '');
  const [programme, setProgramme] = useState(route.params?.programme ?? '');

  const save = () => {
    setProfile((p) => ({ ...p, name, bio, programme }));
    navigation.goBack();
  };

  return (
    <View>
      <Text>Edit Profile</Text>
      <Text>Name</Text>
      <TextInput value={name} onChangeText={setName} />
      <Text>Bio</Text>
      <TextInput value={bio} onChangeText={setBio} />
      <Text>Programme</Text>
      <TextInput value={programme} onChangeText={setProgramme} />
      <Button title="Save" onPress={save} />
    </View>
  );
}