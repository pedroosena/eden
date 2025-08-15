import * as React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";

interface Props extends SvgProps {
  fillColor?: string;
}

const CardBackground = ({ fillColor = "#9BAA58", ...props }: Props) => (
  <Svg
    viewBox="0 0 376 89"
    height={89}
    preserveAspectRatio="none"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props} 
  >
    <Path
      d="M375 60C374.2 84 364.5 88 335.5 88H1.2C1.08954 88 1 87.9105 1 87.8V14.7C1 14.5895 1.0832 14.5 1.19366 14.5C93.2713 14.5014 286.54 15.5259 324.5 14.5C361.053 13.5121 365.399 12.5241 374.658 1.41186C374.776 1.27044 375.011 1.332 375.017 1.51598C375.349 11.5433 375.786 36.4154 375 60Z"
      fill={fillColor}
      stroke={fillColor}
    />
  </Svg>
);

export default CardBackground;
