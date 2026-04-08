import { StyleSheet } from 'react-native';
import { colors } from '../common/color';
import { hs, ms, ws } from '../common/measurement.design';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  profileView: {
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
    width: ws(100),
    height: hs(100),
    borderRadius: ws(50),
    backgroundColor: colors.searchBar,
    marginTop: hs(10),
  },
  headerImage: {
    width: '100%',
    height: '100%',
    overflow: 'hidden',
  },
  profileName: {
    fontSize: ms(22),
    fontWeight: '600',
    fontFamily: 'Poppins-Black',
    paddingTop: hs(10),
  },
  profileEmail: {
    fontSize: ms(12),
    fontWeight: '600',
    fontFamily: 'Poppins-Medium',
    color: colors.customGrey,
    paddingTop: hs(3),
  },
  listContainer: {
    marginTop: hs(5),
    marginLeft: ws(15),
    marginRight: ws(15),
  },

  card: {
    backgroundColor: colors.searchBar,
    borderRadius: ws(10),
    paddingVertical: hs(15),
    paddingHorizontal: ws(15),
    marginBottom: hs(10),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  title: {
    marginLeft: ws(10),
    fontSize: ms(14),
    color: colors.black,
    fontWeight: '600',
    fontFamily: 'Poppins-Medium',
  },

  signOutContainer: {
    marginTop: 'auto',
    marginBottom: hs(30),
    alignItems: 'center',
  },

  signOutText: {
    color: colors.signout,
    fontSize: ms(16),
    fontWeight: '600',
    fontFamily: 'Poppins-Medium',
  },
});
