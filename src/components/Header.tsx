import { Image, Text, View } from 'react-native';
import { styles } from '../styles/HomeScreen';

type HeaderProps = {
  text: string;
  profileImg: any;
  boldText: string;
  notifyImg: any;
};

export const Header: React.FC<HeaderProps> = ({
  text,
  profileImg,
  boldText,
  notifyImg,
}) => {
  return (
    <View style={styles.topContainer}>
      <View style={styles.headerImageView}>
        <View style={{ flexDirection: 'row' }}>
          <Image source={profileImg} style={styles.headerImage} />
          <View style={styles.headerText}>
            <Text style={styles.normalText}>{text}</Text>
            <Text style={styles.personName}>{boldText}</Text>
          </View>
        </View>
      </View>
      <View style={styles.notifyView}>
        <Image source={notifyImg} style={styles.notifyImg} />
      </View>
    </View>
  );
};
