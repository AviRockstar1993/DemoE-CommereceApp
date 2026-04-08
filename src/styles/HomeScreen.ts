import { StyleSheet } from 'react-native';
import { hs, ms, ws } from '../common/measurement.design';
import { colors } from '../common/color';

export const styles = StyleSheet.create({
  container: {
    flex: ws(1),
    backgroundColor: colors.white,
    flexDirection: 'column',
  },
  topContainer: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginLeft: ws(10),
    marginRight: ws(10),
  },
  headerImageView: {
    marginHorizontal: ws(10),
  },
  headerImage: {
    width: ws(48),
    height: hs(48),
    borderRadius: ws(24),
    overflow: 'hidden',
  },
  headerText: {
    flexDirection: 'column',
    justifyContent: 'center',
    paddingHorizontal: ws(8),
  },
  personName: {
    fontSize: ms(14),
    fontWeight: '600',
    fontFamily: 'Poppins-Bold',
  },
  normalText: {
    fontSize: ms(12),
    fontWeight: '300',
    paddingVertical: hs(3),
    fontFamily: 'Poppins-Light',
  },
  notifyView: {
    width: ws(48),
    height: hs(48),
    borderRadius: ws(24),
    marginRight: ws(10),
    backgroundColor: colors.notificationbg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifyImg: {
    width: ws(20),
    height: hs(20),
    overflow: 'hidden',
  },
  searchContainer: {
    marginTop: hs(15),
    backgroundColor: colors.searchBar,
    borderRadius: ws(10),
    paddingHorizontal: ws(15),
    height: hs(40),
    marginLeft: ws(20),
    marginRight: ws(20),
    paddingVertical: hs(8),
    flexDirection: 'row',
    alignItems: 'center',
  },
  textInputStyle: {
    marginLeft: ws(10),
    flex: 1,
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
  seeAll: {
    fontSize: ms(14),
    color: colors.onPressTab,
    fontWeight: '500',
  },
  imageSliderView: {
    marginTop: hs(15),
  },
  sectionListView: {
    marginHorizontal: ws(15),
    marginBottom: hs(10),
  },
  titleView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: hs(10),
    marginHorizontal: ws(5),
  },
});
