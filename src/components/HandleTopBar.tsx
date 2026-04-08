import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextStyle,
} from 'react-native';
import { hs, ms, ws } from '../common/measurement.design';
import { colors } from '../common/color';
import RedLogo from '../images/assets/svg/redLogo.svg';
import BackArrow from './BackArrow';

interface HeaderProps {
  title: string;
  onBack?: () => void;
  LeftComponent?: React.ReactNode;
  RightIcon?: React.FC<any>;
  titleAlign?: 'left' | 'center' | 'right';
  titleProps?: {
    style?: TextStyle;
    [key: string]: any;
  };
  rightIconProps?: any;
}

const HandleTopHeader: React.FC<HeaderProps> = ({
  title,
  onBack,
  LeftComponent,
  RightIcon,
  titleAlign,
  titleProps,
  rightIconProps,
}) => {
  return (
    <View style={styles.headerView}>
      <View style={styles.leftContainer}>
        {onBack ? <BackArrow onPress={onBack} /> : null}
      </View>

      <View
        style={[
          styles.titleContainer,
          titleAlign === 'left' && { alignItems: 'flex-start' },
          titleAlign === 'center' && { alignItems: 'center' },
          titleAlign === 'right' && { alignItems: 'flex-end' },
        ]}
      >
        <Text style={[styles.title, titleProps?.style]} {...titleProps}>
          {title}
        </Text>
      </View>
      {RightIcon ? (
        <TouchableOpacity style={styles.rightIcon}>
          <RightIcon {...rightIconProps} />
        </TouchableOpacity>
      ) : (
        <View style={styles.rightIcon} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  headerView: {
    flexDirection: 'row',
    marginTop: hs(10),
    marginBottom: hs(10),
    justifyContent: 'space-between',
    alignItems: 'center',
    height: hs(40),
    marginLeft: ws(10),
  },

  backButton: {
    left: 0,
  },
  title: {
    fontSize: ms(16),
    fontWeight: '600',
    textAlign: 'center',
    fontFamily: 'Poppins-Black',
  },
  leftContainer: {
    width: ws(48),
    height: hs(48),
    borderRadius: ws(24),
    backgroundColor: colors.notificationbg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightIcon: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  titleContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: ws(-55),
  },
});

export default HandleTopHeader;
