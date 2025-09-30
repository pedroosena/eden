import { Dimensions } from "react-native";

const { width: deviceWidth, height: deviceHeight } = Dimensions.get('window');

export function hp(percentage) {
    return (percentage * deviceHeight) / 100;
}

export function wp(percentage) {
    return (percentage * deviceWidth) / 100;
}