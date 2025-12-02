import React, { useState, useCallback } from 'react';
import Board from './components/Board';
import './App.css'

export type CellItem = {
    hasItem: boolean;
    clicked: boolean;
};

const BOARD_SIZE = 6; // 6x6

const createItems = (): CellItem[] => {
    const items: CellItem[] = Array.from({ length: BOARD_SIZE * BOARD_SIZE }, () => ({
        hasItem: false,
        clicked: false
    }));
    const idx = Math.floor(Math.random() * items.length);
    items[idx].hasItem = true;
    return items;
};

const App: React.FC = () => {
    const [items, setItems] = useState<CellItem[]>(createItems);
    const [tries, setTries] = useState<number>(0);
    const [found, setFound] = useState<boolean>(false);

    const reset = useCallback(() => {
        setItems(createItems());
        setTries(0);
        setFound(false);
    }, []);

    const handleClick = useCallback((index: number) => {
        if (found) return;
        setItems((prev) => {
            const copy = prev.map((it) => ({ ...it }));
            if (copy[index].clicked) return prev;
            copy[index].clicked = true;
            if (copy[index].hasItem) {
                setFound(true);
            }
            return copy;
        });
        setTries((t) => t + 1);
    }, [found]);

    return (
        <div className="app">
            <h1>Найди кольцо</h1>
            <Board
                items={items}
                size={BOARD_SIZE}
                onCellClick={handleClick}
            />
            <div className="controls">
                <div className="tries">Tries: {tries}</div>
                <button onClick={reset} className="reset">Reset</button>
            </div>
            {found && <div className="message">Найдено! Нажмите Reset, чтобы начать снова.</div>}
        </div>
    );
};

export default App;