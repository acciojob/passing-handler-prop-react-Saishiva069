import React from 'react';

function ColourSelector({ colors, setSelectedColor }) {
  return (
    <div className="color-buttons">
      {colors.map((color) => (
        <button
          key={color.name}
          onClick={() => setSelectedColor(color.value)}
          style={{ background: color.value }}
        >
          {color.name}
        </button>
      ))}
    </div>
  );
}

export default ColourSelector;
