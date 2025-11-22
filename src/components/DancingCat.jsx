import { useState } from 'react';
import catSvg from '../assets/images/cat.svg';
import '../styles/DancingCat.css';

const DancingCat = ({ isAnimating }) => {
  return (
    <div className="dancing-cat-container">
      <img
        src={catSvg}
        alt="Dancing Cat"
        className={`dancing-cat ${isAnimating ? 'dancing' : ''}`}
      />
    </div>
  );
};

export default DancingCat;
