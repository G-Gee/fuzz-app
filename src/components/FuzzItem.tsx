import React from 'react';

interface FuzzItemProps {
    title: string;
    description: string;
    onClick: () => void;
}

const FuzzItem: React.FC<FuzzItemProps> = ({ title, description, onClick }) => {
    return (
        <div className="fuzz-item" onClick={onClick}>
            <h3 className="fuzz-item-title">{title}</h3>
            <p className="fuzz-item-description">{description}</p>
        </div>
    );
};

export default FuzzItem;