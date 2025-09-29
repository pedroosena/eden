import * as React from "react";
import Svg, { G, Path, Defs } from "react-native-svg";
import { useTheme } from "../../src/contexts/ThemeContext";


/* SVGR has dropped some elements not supported by react-native-svg: filter */
const TabBarBackground = (props) => {
  const { theme } = useTheme(); 

  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width="95%"
      height={62}
      fill="none"
      viewBox="0 0 409 62"
      {...props}
    >
      <G>
        <Path
          fill={theme.bottomTabsPrimary} // exemplo usando o theme
          d="M375 0c16.569 0 30 13.432 30 30v14c0 5.523-4.477 10-10 10H14C8.477 54 4 49.523 4 44V30C4 13.432 17.432 0 34 0h120l.001.004q.133-.003.267-.004c8.529 0 15.892 4.986 19.34 12.2C177.905 25.433 190.335 35 205 35c13.313 0 24.783-7.884 30-19.237v.06a1 1 0 0 1 .057-.089.5.5 0 0 1 .122-.213l.002-.002.012-.019.049-.068.061-.087.001-.001.007-.015.01-.026q.048-.105.1-.182.022-.03.05-.064L236.5 13l.083-.084.013-.018.001-.002a.7.7 0 0 1 .124-.149l.034-.052q-.014.019-.02.029l.006-.012.01-.02.038-.07.042-.06a.6.6 0 0 1 .132-.117q.003-.002.009-.005C240.37 5.095 247.804 0 256.429 0q.134.001.266.004l.001-.004z"
        />
      </G>
      <Defs />
    </Svg>
  );
};

export default TabBarBackground;
