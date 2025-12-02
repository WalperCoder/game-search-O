import React from 'react';
import { CellItem } from '../App';

type Props = {
    index: number;
    item: CellItem;
    onClick: () => void;
};

const Cell: React.FC<Props> = ({ item, onClick }) => {
    const className = `cell ${item.clicked ? 'open' : 'closed'}`;
    return (
        <div className={className} onClick={onClick} role="button" tabIndex={0}>
            {item.clicked && item.hasItem ? <span className="ring">O</span> : null}
        </div>
    );
};

export default Cell;