import { FlatList, Image, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../styles/AllProductScreen';
import HandleTopHeader from '../components/HandleTopBar';
import Ionicons from 'react-native-vector-icons/Ionicons';
import PlusIcon from '../assets/images/svg/plusIcon.svg';
import { colors } from '../common/color';
import { useState } from 'react';
import { products } from '../components/Products';

const AllProductScreen = ({ navigation }: any) => {
  const goBack = () => {
    navigation.goBack();
  };

  const [likedItems, setLikedItems] = useState<{ [key: string]: boolean }>({});

  const flatProducts = products.flatMap(section => section.data);

  const handleLike = (id: string) => {
    setLikedItems((prev: any) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const renderItem = ({ item }: any) => {
    return (
      <View style={styles.card}>
        <View style={styles.imageContainer}>
          <Image source={item.image} style={styles.image} />

          <TouchableOpacity
            style={styles.heartIcon}
            onPress={() => handleLike(item.id)}
          >
            <Ionicons
              name={likedItems[item.id] ? 'heart' : 'heart-outline'}
              size={24}
              color={colors.white}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.textContainer}>
          <View>
            <Text style={styles.title}>{item.name}</Text>
            <Text style={styles.price}>${item.price}</Text>
          </View>
          <TouchableOpacity
            style={{ alignItems: 'center', justifyContent: 'center' }}
          >
            <PlusIcon width={24} height={24} fill={colors.white} />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <HandleTopHeader title="Products" onBack={goBack} titleAlign="center" />
      <FlatList
        data={flatProducts}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
      />
    </SafeAreaView>
  );
};
export default AllProductScreen;
