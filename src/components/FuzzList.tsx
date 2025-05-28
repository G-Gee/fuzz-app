import React from 'react';
import FuzzItem from './FuzzItem';
import { FuzzItemProps } from '../types';

interface FuzzListProps {
  items: FuzzItemProps[];
}

const FuzzList: React.FC<FuzzListProps> = ({ items }) => {
  return (
    <div className="fuzz-list">
      {items.length === 0 ? (
        <p>No items available.</p>
      ) : (
        items.map((item) => <FuzzItem key={item.id} {...item} />)
      )}
    </div>
  );
};

export default FuzzList;