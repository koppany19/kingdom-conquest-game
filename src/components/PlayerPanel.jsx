import React from 'react';
import styled from 'styled-components';

const Panel = styled.div`

    padding: 8px 12px;
    border-radius: 6px;
    min-width: 140px;
    box-sizing: border-box;
    flex-shrink: 0;
    width: 15%;
    min-width: 200px;
    background-color: #222222;
    color: #f0f0f0; 
    overflow-y: auto;
    padding: 1em;
`;

export default function PlayerPanel({ label, player }) {
    return (
        <Panel>
            <div style={{ fontWeight: 700, marginBottom: 6 }}>{label}</div>
            <div>Wheat: {player.wheat}</div>
            <div>Wood: {player.wood}</div>
            <div>Gold: {player.gold}</div>
        </Panel>
    );
}