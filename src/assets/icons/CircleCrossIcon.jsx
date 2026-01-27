import React from 'react';

function CircleCrossIcon(props) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="red" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        fill="grey"
        d="M10,1.9c4.5,0,8.1,3.6,8.1,8.1s-3.6,8.1-8.1,8.1S1.9,14.5,1.9,10S5.5,1.9,10,1.9z 
               M10,20c5.5,0,10-4.5,10-10S15.5,0,10,0S0,4.5,0,10S4.5,20,10,20z 
               M13.9,7.4c0.4-0.4,0.4-1,0-1.3c-0.4-0.4-1-0.4-1.3,0L10,8.7L7.4,6.1
               c-0.4-0.4-1-0.4-1.3,0c-0.4,0.4-0.4,1,0,1.3L8.7,10l-2.6,2.6
               c-0.4,0.4-0.4,1,0,1.3c0.4,0.4,1,0.4,1.3,0L10,11.3l2.6,2.6
               c0.4,0.4,1,0.4,1.3,0c0.4-0.4,0.4-1,0-1.3L11.3,10L13.9,7.4z"
      />
    </svg>
  );
}

export default CircleCrossIcon;
