import React, { useRef, useState } from 'react';
import {
  View,
  Image,
  Dimensions,
  StyleSheet,
  Animated,
  Text,
} from 'react-native';
import { hs, ws } from '../common/measurement.design';
import { colors } from '../common/color';

const { width } = Dimensions.get('window');

const banners = [
  {
    id: '1',
    title: 'Get Winter Discount',
    discount: '20% Off',
    subtitle: 'For Children',
    image: require('../assets/images/png/kids.png'),
  },
  {
    id: '2',
    title: 'Summer Sale',
    discount: '30% Off',
    subtitle: 'For Everyone',
    image: require('../assets/images/png/kids.png'),
  },
  {
    id: '3',
    title: 'Summer Sale',
    discount: '30% Off',
    subtitle: 'For Everyone',
    image: require('../assets/images/png/kids.png'),
  },
  {
    id: '4',
    title: 'Summer Sale',
    discount: '30% Off',
    subtitle: 'For Everyone',
    image: require('../assets/images/png/kids.png'),
  },
];

const ImageSlider = () => {
  const scrollX = useRef(new Animated.Value(0)).current;
  const [currentIndex, setCurrentIndex] = useState(0);

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const viewConfig = useRef({
    viewAreaCoveragePercentThreshold: ws(40),
  }).current;

  return (
    <View>
      <Animated.FlatList
        data={banners}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.cardContainer}>
            <View style={styles.card}>
              {/* Left Text */}
              <View style={styles.textContainer}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.discount}>{item.discount}</Text>
                <Text style={styles.subtitle}>{item.subtitle}</Text>
              </View>

              {/* Right Image */}
              <Image source={item.image} style={styles.bannerImage} />
            </View>
          </View>
        )}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false },
        )}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewConfig}
        contentContainerStyle={{
          paddingHorizontal: (width - width * 0.9) / 2,
        }}
        snapToInterval={width}
        decelerationRate="fast"
      />

      {/* Indicator */}
      <View style={styles.indicatorContainer}>
        {banners.map((_, index) => {
          return (
            <View
              key={index}
              style={[styles.dot, currentIndex === index && styles.activeDot]}
            />
          );
        })}
      </View>
    </View>
  );
};

export default ImageSlider;

const styles = StyleSheet.create({
  image: {
    width: width,
    height: hs(100),
    resizeMode: 'cover',
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: hs(10),
  },
  dot: {
    height: hs(8),
    width: ws(8),
    borderRadius: ws(4),
    backgroundColor: '#ccc',
    margin: ws(5),
  },
  activeDot: {
    backgroundColor: '#333',
    width: ws(8),
    height: hs(8),
  },
  cardContainer: {
    width: width,
  },

  card: {
    width: width * 0.9,
    height: hs(150),
    backgroundColor: colors.bannerBck,
    borderRadius: ws(20),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: ws(20),
  },

  textContainer: {
    flex: 1,
  },

  title: {
    color: colors.white,
    fontSize: ws(14),
    marginBottom: hs(5),
    fontWeight: '600',
    fontFamily: 'Poppins-Bold',
  },

  discount: {
    color: colors.white,
    fontSize: ws(22),
    fontWeight: '600',
    fontFamily: 'Poppins-Bold',
  },

  subtitle: {
    color: colors.white,
    fontSize: ws(14),
    marginTop: hs(5),
    fontFamily: 'Poppins-Bold',
    fontWeight: '600',
  },

  bannerImage: {
    width: ws(100),
    height: hs(120),
    resizeMode: 'contain',
    overflow: 'hidden',
  },
});
