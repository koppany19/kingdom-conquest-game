import styled from 'styled-components';
import { getCellSize } from './StyledCell.jsx';

const getBgForChar = (char) => {
  if (!char) return 'white';
  const name = char.constructor && char.constructor.name;
  switch (name) {
    case 'Miner':
      return 'yellow';
    case 'Lumberjack':
      return 'brown';
    case 'Peasant':
      return 'white';
    default:
      return 'white';
  }
};

const getColorForChar = (char) => 'black';

const StyledCharacter = styled.div`
  width: ${props => (props.size || getCellSize() / 3.3)}px;
  height: ${props => (props.size || getCellSize() / 3.3)}px;
  background-color: ${props => getBgForChar(props.char)};
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  color: ${props => getColorForChar(props.char)};
  font-weight: bold;
  position: absolute;
  transform: translate(${props => props.index * (props.size || getCellSize() / 3.3)}px, ${props => props.index * (props.size || getCellSize() / 3.3)}px);
  
  ${props => (props.selected ? `box-shadow: 0px 0px 8px 6px #fffdaba8;` : '')}
  border: solid 2px ${props => props.teamColor};


  user-select: none;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
`;

export default StyledCharacter;
