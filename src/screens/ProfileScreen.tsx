import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../styles/ProfileScreen';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { colors } from '../common/color';
import { hs } from '../common/measurement.design';

const ProfileScreen = ({ navigation }: any) => {
  const menuItems = [
    { id: '1', title: 'Profile', icon: 'person' },
    { id: '2', title: 'Setting', icon: 'settings' },
    { id: '3', title: 'Contact', icon: 'mail' },
    { id: '4', title: 'Share App', icon: 'share-social' },
    { id: '5', title: 'Help', icon: 'help-circle' },
  ];

  const renderItem = (item: any) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => {
        if (item.title === 'Setting') {
          navigation.navigate('Settings');
        }
      }}
    >
      <View style={styles.leftSection}>
        <Ionicons name={item.icon} size={24} color={colors.black} />
        <Text style={styles.title}>{item.title}</Text>
      </View>

      <Ionicons name="chevron-forward" size={24} color={colors.black} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={{ alignItems: 'center' }}>
        <View style={styles.profileView}>
          <Image
            source={require('../assets/images/png/profileImg.png')}
            style={styles.headerImage}
          />
        </View>
        <Text style={styles.profileName}>Mark Adam</Text>
        <Text style={styles.profileEmail}>Sunny_Koelpin45@hotmail.com</Text>
      </View>
      <View style={{ marginTop: hs(20) }}>
        <FlatList
          data={menuItems}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.listContainer}>{renderItem(item)}</View>
          )}
        />
      </View>

      {/* Sign Out */}
      <TouchableOpacity style={styles.signOutContainer}>
        <Text style={styles.signOutText}>Sign Out</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};
export default ProfileScreen;
