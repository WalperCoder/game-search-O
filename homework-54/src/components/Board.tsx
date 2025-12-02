import React from 'react';
import Cell from './Cell';
import { CellItem } from '../App';

type Props = {
    items: CellItem[];
    size: number;
    onCellClick: (index: number) => void;
};

const Board: React.FC<Props> = ({ items, size, onCellClick }) => {
    return (
        <div
            className="board"
            style={{
                gridTemplateColumns: `repeat(${size}, 1fr)`,
                width: `${size * 48}px`
            }}
        >
            {items.map((it, idx) => (
                <Cell
                    key={idx}
                    index={idx}
                    item={it}
                    onClick={() => onCellClick(idx)}
                />
            ))}
        </div>
    );
};

export default Board;