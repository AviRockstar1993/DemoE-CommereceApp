import { SafeAreaView } from 'react-native-safe-area-context';

import HandleTopHeader from '../components/HandleTopBar';
import { styles } from '../styles/SettingScreen';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Image, SectionList, Text, TouchableOpacity, View } from 'react-native';
import { hs } from '../common/measurement.design';

type ProfileItem = {
  id: string;
  type: 'profile';
  name: string;
  email: string;
  image: any;
};

type SettingItem = {
  id: string;
  type?: 'setting';
  title: string;
  icon: string;
  value?: string;
};

type ItemType = ProfileItem | SettingItem;

type SectionType = {
  title: string;
  data: ItemType[];
};

const SettingScreen = ({ navigation }: any) => {
  const goBack = () => {
    navigation.goBack();
  };

  const DATA: SectionType[] = [
    {
      title: 'Account',
      data: [
        {
          id: '1',
          type: 'profile',
          name: 'Mark Adam',
          email: 'Sunny_Koelpin45@hotmail.com',
          image: require('../assets/images/png/profileImg.png'),
        },
      ],
    },
    {
      title: 'Setting',
      data: [
        { id: '2', title: 'Notification', icon: 'notifications' },
        { id: '3', title: 'Language', icon: 'globe', value: 'English' },
        { id: '4', title: 'Privacy', icon: 'shield' },
        { id: '5', title: 'Help Center', icon: 'headset' },
        { id: '6', title: 'About us', icon: 'information-circle' },
      ],
    },
  ];

  const renderItem = ({ item }: any) => {
    if (item.type === 'profile') {
      return (
        <View>
          <TouchableOpacity style={styles.card}>
            <View style={styles.row}>
              <Image source={item?.image} style={styles.avatar} />
              <View style={styles.titleView}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.email}>{item.email}</Text>
              </View>
              <Ionicons name="chevron-forward" size={24} />
            </View>
          </TouchableOpacity>
          <View style={styles.lineView} />
        </View>
      );
    }

    return (
      <TouchableOpacity style={styles.card}>
        <View style={styles.rowLower}>
          <Ionicons name={item.icon} size={24} style={styles.icon} />
          <Text style={styles.title}>{item.title}</Text>

          <View style={{ flex: 1 }} />

          {item.value && <Text style={styles.value}>{item.value}</Text>}

          <Ionicons name="chevron-forward" size={24} />
        </View>
      </TouchableOpacity>
    );
  };

  const renderSectionHeader = ({ section: { title } }: any) => (
    <View>
      {title === 'Setting' ? (
        <Text style={[styles.sectionHeader, { marginTop: hs(20) }]}>
          {title}
        </Text>
      ) : (
        <Text style={styles.sectionHeader}>{title}</Text>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <HandleTopHeader title="Settings" onBack={goBack} titleAlign="center" />
      <SectionList
        sections={DATA}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        contentContainerStyle={{ padding: 16 }}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      />
    </SafeAreaView>
  );
};
export default SettingScreen;
