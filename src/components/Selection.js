import React, { useState } from 'react';

const Selection = (props) => {
  const { applyColor } = props;

  const [style, updateSelectionStyle] = useState({
    background: ""
  });

  const handleClick = () => {
    applyColor((selectedBackground) => {
      updateSelectionStyle(selectedBackground);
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
