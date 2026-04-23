import React from 'react';
import styled from 'styled-components';

const PLAYER_COLORS = {
    A: '#3498db',
    B: '#e74c3c',
    DEFAULT: '#ffffff'
};

const getPlayerColor = (owner) => PLAYER_COLORS[owner] || PLAYER_COLORS.DEFAULT;

const StyledDiv = styled.div`
    width: 90%;
    height: 90%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-weight: bold;
    font-size: 1.2em;
    border-radius: 4px;
    cursor: pointer;
    background-color: #555;
    color: white;
    border: 4px solid   ${({ owner }) => getPlayerColor(owner)};
    box-shadow: 0 0 8px ${({ owner }) => getPlayerColor(owner)};
    position: absolute;
    top: 5%;
    left: 5%;
    box-sizing: border-box;
`;

export default function StyledBuilding({ owner, type, children, onClick, ...rest }) {
    return (
        <StyledDiv
            owner={owner}
            type={type}
            onClick={onClick}
            {...rest}
        >
            {children}
        </StyledDiv>
    );
}