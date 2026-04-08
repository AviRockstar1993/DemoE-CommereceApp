import { StyleSheet } from 'react-native';
import { hs, ms, ws } from '../common/measurement.design';
import { colors } from '../common/color';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: ws(10),
  },
  row: {
    justifyContent: 'space-between',
    marginTop: hs(10),
    marginLeft: ws(5),
    marginRight: ws(5),
  },
  card: {
    width: ws(150),
    borderRadius: ws(15),
    backgroundColor: colors.searchBar,
    overflow: 'hidden',
    marginLeft: ws(5),
    marginHorizontal: ws(5),
    //shadow (ios)
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    // shadow (Android)
    elevation: 3,
  },
  header: {
    fontSize: ms(16),
    fontWeight: '600',
    fontFamily: 'Poppins-Black',
  },
  imageContainer: {
    position: 'relative',
  },

  image: {
    width: '100%',
    height: hs(110),
    resizeMode: 'cover',
  },

  heartIcon: {
    position: 'absolute',
    top: hs(10),
    right: ws(10),
  },

  textContainer: {
    padding: ws(10),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  title: {
    fontSize: ms(14),
    fontWeight: '600',
    color: colors.black,
    paddingHorizontal: ws(5),
  },

  price: {
    fontSize: ms(12),
    color: colors.onPressTab,
    marginTop: hs(5),
    fontWeight: '600',
    paddingHorizontal: ws(5),
  },
});
