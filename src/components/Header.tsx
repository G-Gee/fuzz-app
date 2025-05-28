import React from 'react';

const Header: React.FC = () => {
    return (
        <header>
            <div className="logo">
                <h1>Fuzz App</h1>
            </div>
            <nav>
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/fuzz-list">Fuzz List</a></li>
                    <li><a href="/submit">Submit</a></li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;