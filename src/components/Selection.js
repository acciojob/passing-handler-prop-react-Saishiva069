import React, { useState } from 'react';

function Selection({ selectedColor }) {
  const [background, setBackground] = useState('');

  const changeColor = () => {
    setBackground(selectedColor);
  };

  return (
    <div
      className="fix-box"
      onClick={changeColor}
      style={{ background: background }}
    >
    </div>
  );
}

export default Selection;
