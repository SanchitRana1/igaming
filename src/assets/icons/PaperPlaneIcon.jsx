import React from 'react';

function PaperPlaneIcon() {
  return (
    // <svg
    //   width="20"
    //   height="20"
    //   viewBox="0 0 60 60"
    //   fill="currentColor"
    //   xmlns="http://www.w3.org/2000/svg"
    //   // Added stroke properties to make the lines slightly thicker
    //   stroke="currentColor"
    //   strokeWidth="1.5"
    //   strokeLinejoin="round" // Ensures corners are smooth
    //   {...props}
    // >
    //   <g>
    //     <path d="m19.722 59.468c.578.356 1.213.532 1.844.532.809 0 1.611-.289 2.276-.856l30.889-26.373c.807-.688 1.27-1.698 1.27-2.771s-.463-2.082-1.27-2.771l-30.889-26.373c-1.183-1.01-2.8-1.137-4.12-.324-1.363.839-1.995 2.396-1.61 3.968l6.135 25.102c.063.261.063.536 0 .797l-6.135 25.102c-.384 1.571.248 3.129 1.61 3.968zm.332-3.493 6.135-25.102c.14-.571.14-1.175 0-1.746l-6.135-25.102c-.211-.865.231-1.492.716-1.79.125-.077.429-.235.812-.235.291 0 .625.091.961.378l30.889 26.373c.361.309.568.764.568 1.249s-.207.94-.568 1.249l-30.889 26.373c-.778.666-1.553.279-1.773.143-.485-.298-.927-.925-.716-1.79z" />
    //     <path d="m12 22c-4.411 0-8 3.589-8 8s3.589 8 8 8 8-3.589 8-8-3.589-8-8-8zm0 14c-3.309 0-6-2.691-6-6s2.691-6 6-6 6 2.691 6 6-2.691 6-6 6z" />
    //   </g>
    // </svg>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-chevrons-right-icon lucide-chevrons-right"
    >
      <path d="m6 17 5-5-5-5" />
      <path d="m13 17 5-5-5-5" />
    </svg>
  );
}

export default PaperPlaneIcon;
