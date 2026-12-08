import React, { useState } from 'react';

function Selection({ selectedColor }) {
  const [background, setBackground] = useState('');

  const changeColor = () => {
    if (selectedColor) {
      setBackground(selectedColor);
    }
  };

  return (
    <div
      className="fix-box"
      onClick={changeColor}
      style={{ background: background }}
    >
      <h3>Selection</h3>
    </div>
  );
}

export default Selection;
