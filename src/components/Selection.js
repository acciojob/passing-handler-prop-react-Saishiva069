
import React, { useState } from 'react';

const Selection = (props) => {
  const { applyColor } = props;

  const [style, updateSelectionStyle] = useState({
    background: ""
  });

  const handleClick = () => {
    applyColor((selectedBackground) => {
      updateSelectionStyle({
        background: selectedBackground.background
      });
    });
  };

  return (
    <div
      className="fix-box"
      style={style}
      onClick={handleClick}
    >
    </div>
  );
};

export default Selection;
