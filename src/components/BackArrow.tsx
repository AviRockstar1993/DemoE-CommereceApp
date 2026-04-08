import { StyleSheet, TouchableOpacity, View } from 'react-native';
import BackIcon from '../assets/images/svg/backIcon.svg';

type BackArrowProps = {
  onPress: () => void;
};

const BackArrow: React.FC<BackArrowProps> = ({ onPress }) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <BackIcon width={24} height={24} fill="black" />
    </TouchableOpacity>
  );
};
export default BackArrow;
