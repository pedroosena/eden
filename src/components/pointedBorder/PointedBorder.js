import React from 'react';
import Svg, { Path } from 'react-native-svg';

const PointedBorder = ({ color }) => {
  const width = 15; 
  const height = 15; 

  const path = `M0,0 L${width},0 L0,${height} Z`;

  return (
    <Svg
      width={width}
      height={height}
      style={{ position: 'absolute', top: 0, right: 0 }}
      viewBox={`0 0 ${width} ${height}`}
    >
      <Path d={path} fill={color} />
    </Svg>
  );
};

export default PointedBorder;