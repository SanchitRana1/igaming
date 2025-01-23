import React from 'react';

function PencilIcon(props) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <g>
        <path d="M12.4,3.4l-11,11c-0.1,0.1-0.1,0.1-0.1,0.2L0,19.5c0,0.1,0,0.3,0.1,0.4C0.2,19.9,0.3,20,0.4,20c0,0,0.1,0,0.1,0l4.9-1.2c0.1,0,0.1-0.1,0.2-0.1l11-11L12.4,3.4z"/>
        <path d="M19.4,1.8l-1.2-1.2c-0.8-0.8-2.2-0.8-3.1,0l-1.5,1.5l4.3,4.3l1.5-1.5C19.8,4.5,20,4,20,3.4C20,2.8,19.8,2.3,19.4,1.8z"/>
      </g>
    </svg>
  );
}

export default PencilIcon;
