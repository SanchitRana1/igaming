import React from 'react';

function ClockIcon(props) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M10,0c5.5,0,10,4.5,10,10s-4.5,10-10,10S0,15.5,0,10S4.5,0,10,0z M10,4C9.7,4,9.5,4.1,9.3,4.3C9.1,4.5,9,4.7,9,5v5c0,0.3,0.1,0.5,0.3,0.7l3,3c0.2,0.2,0.4,0.3,0.7,0.3c0.3,0,0.5-0.1,0.7-0.3S14,13.3,14,13c0-0.3-0.1-0.5-0.3-0.7L11,9.6V5c0-0.3-0.1-0.5-0.3-0.7C10.5,4.1,10.3,4,10,4z" />
    </svg>
  );
}

export default ClockIcon;
