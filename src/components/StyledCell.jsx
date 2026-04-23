import React from 'react';
import styled from 'styled-components';
import { HORIZONTAL_CELL_NUMBER, VERTICAL_CELL_NUMBER } from '../App.jsx';

// game board layout constants moved here
export const GAME_BOARD_WIDTH = window.innerWidth * 0.7;
export const GAME_BOARD_HEIGHT = window.innerHeight * 0.8;

export function getCellSize() {
  return Math.min(
    (GAME_BOARD_WIDTH - 2) / HORIZONTAL_CELL_NUMBER,
    (GAME_BOARD_HEIGHT - 2) / VERTICAL_CELL_NUMBER
  );
}

const typeToColor = {
  Farm: 'lightgreen',
  Mine: 'lightgray',
  Forest: 'saddlebrown',
  Barrack: 'firebrick',
  Main: 'blue',
  Obstacle: 'black',
  Lake: 'lightblue',
  Rock: 'darkgray',
  Swamp: 'olive',
};

const StyledDiv = styled.div`
  width: ${props => props._size}px;
  height: ${props => props._size}px;
  border: 1px solid rgba(0, 0, 0, 0.24);
  box-sizing: border-box;
  padding: 0;
  margin: 0;
  background-color: ${props => typeToColor[props.type] || 'green'};
  position: relative;
  ${props => props.isMoveOption ? 'box-shadow: inset 0 0 8px rgba(255, 249, 126, 0.64);' : ''}
`;

export default function StyledCell({ size, type, children, ...rest }) {
  const computedSize = size || getCellSize();
  return (
    <StyledDiv _size={computedSize} type={type} {...rest}>
      {children}
    </StyledDiv>
  );
}
