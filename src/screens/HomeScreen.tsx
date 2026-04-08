import {
  FlatList,
  Image,
  SectionList,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../styles/HomeScreen';
import { Header } from '../components/Header';
import Icon from 'react-native-vector-icons/Ionicons';
import { colors } from '../common/color';
import { hs, ws } from '../common/measurement.design';
import ImageSlider from '../components/ImageSlider';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useMemo, useState } from 'react';
import { products } from '../components/Products';

const HomeScreen = ({ navigation }: any) => {
  const [likedItems, setLikedItems] = useState<{ [key: string]: boolean }>({});

  const handleLike = (id: string) => {
    setLikedItems((prev: any) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const renderItem = ({ item }: any) => {
    const isLiked = likedItems[item.id];
    return (
      <View style={styles.card}>
        <View style={styles.imageContainer}>
          <Image source={item.image} style={styles.image} />

          <TouchableOpacity
            style={styles.heartIcon}
            onPress={() => handleLike(item.id)}
          >
            <Ionicons
              name={isLiked ? 'heart' : 'heart-outline'}
              size={22}
              color={colors.white}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.title}>{item.name}</Text>
          <Text style={styles.price}>${item.price}</Text>
        </View>
      </View>
    );
  };

  const HorizontalList = ({ items }: any) => {
    return (
      <FlatList
        data={items}
        horizontal
        keyExtractor={item => item.id}
        renderItem={renderItem}
        showsHorizontalScrollIndicator={false}
      />
    );
  };

  const sections = useMemo(() => {
    return products.map((section, index) => ({
      title: section.title,
      data: [section.data],
      index,
    }));
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Header
        text="Hello!"
        profileImg={require('../assets/images/png/PersonProfile.png')}
        boldText="John William"
        notifyImg={require('../assets/images/png/notification.png')}
      />
      <View style={styles.searchContainer}>
        <Icon name="search-outline" size={24} color={colors.searchIcon} />
        <TextInput
          placeholder="Search..."
          placeholderTextColor={colors.defaultTab}
          style={styles.textInputStyle}
        />
      </View>
      <View style={styles.imageSliderView}>
        <ImageSlider />
      </View>
      <View style={styles.sectionListView}>
        <SectionList
          sections={sections}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => <HorizontalList items={item} />}
          renderSectionHeader={({ section }) => (
            <View
              style={[
                styles.titleView,
                { marginTop: section.index === 0 ? 0 : hs(20) },
              ]}
            >
              <Text style={styles.header}>{section.title}</Text>

              <TouchableOpacity
                onPress={() => navigation.navigate('ProductList')}
              >
                <Text style={styles.seeAll}>See All</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
};
export default HomeScreen;
