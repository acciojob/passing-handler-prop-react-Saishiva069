import React, { useState } from 'react';
import ColourSelector from './ColourSelector';
import Selection from './Selection';

function App() {
  const [selectedColor, setSelectedColor] = useState('');

  const colors = [
    {
      name: 'Blue',
      value: 'linear-gradient(135deg, #00c6ff, #0072ff)'
    },
    {
      name: 'Orange',
      value: 'linear-gradient(135deg, #ffb347, #ff8008)'
    },
    {
      name: 'Green',
      value: 'linear-gradient(135deg, #56ab2f, #a8e063)'
    }
  ];

  return (
    <div>
      <h4>Select the gradient and then the Box to change the color</h4>

      <ColourSelector
        colors={colors}
        setSelectedColor={setSelectedColor}
      />

      <div className="selection-container">
        <Selection selectedColor={selectedColor} />
        <Selection selectedColor={selectedColor} />
        <Selection selectedColor={selectedColor} />
      </div>
    </div>
  );
}

export default App;
