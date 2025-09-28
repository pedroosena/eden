import * as React from "react";
import Svg, { Rect } from "react-native-svg";
const Settings = (props) => (
  <Svg
    width={30}
    height={17}
    viewBox="0 0 30 17"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <Rect width={22} height={4} rx={2} fill={props.color || "#254D33"} />
    <Rect y={13} width={26} height={4} rx={2} fill={props.color || "#254D33"} />
    <Rect y={6} width={30} height={5} rx={2} fill={props.color || "#254D33"} />
  </Svg>
);
export default Settings;
