import { StyleSheet } from 'react-native';
import { hs, ms, ws } from '../common/measurement.design';
import { colors } from '../common/color';

export const styles = StyleSheet.create({
  container: {
    flex: ws(1),
    padding: ws(10),
  },
  sectionHeader: {
    fontSize: ms(14),
    fontFamily: 'Poppins-Black',
    color: colors.black,
    fontWeight: '600',
    marginVertical: hs(10),
  },
  card: {
    backgroundColor: colors.notificationbg,
    borderRadius: ws(10),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    height: hs(48),
  },
  rowLower: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: ws(10),
  },
  avatar: {
    height: hs(48),
    width: ws(48),
    borderRadius: ws(24),
    marginRight: ws(10),
  },
  name: {
    fontSize: ms(15),
    fontWeight: '600',
    fontFamily: 'Poppins-Black',
    color: colors.black,
  },
  email: {
    fontSize: ms(12),
    color: colors.email,
    fontWeight: '600',
    paddingTop: hs(2),
    fontFamily: 'Poppins-Black',
  },
  icon: {
    marginRight: 12,
  },
  title: {
    fontSize: ms(14),
    color: colors.black,
    fontWeight: '600',
    fontFamily: 'Poppins-Bold',
  },
  value: {
    fontSize: ms(12),
    color: colors.black,
    fontWeight: '400',
    fontFamily: 'Poppins-Black',
    marginRight: ws(5),
  },
  titleView: {
    flex: ws(1),
  },
  lineView: {
    height: hs(1),
    backgroundColor: colors.defaultTab,
    marginTop: hs(20),
  },
});
