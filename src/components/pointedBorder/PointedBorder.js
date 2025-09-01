import React from 'react';
import Svg, { Path } from 'react-native-svg';

const PointedBorder = ({ color }) => {
  const width = 15; // Largura do "ponto"
  const height = 15; // Altura do "ponto"

  // O 'd' define o caminho de desenho:
  // M0,0 - Move para a coordenada (0,0)
  // L${width},0 - Desenha uma linha até o final da largura (canto superior direito)
  // L0,${height} - Desenha uma linha de volta, criando um triângulo
  // Z - Fecha o caminho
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