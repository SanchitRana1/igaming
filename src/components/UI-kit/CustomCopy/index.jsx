import React, { useState } from 'react';
import { Box } from '@mui/material';
import CopyIcon from '@stock-images/copyicon.png';
import CopiedIcon from '@stock-images/copiedicon.png';

const CopyToClipboard = ({ data }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    setTimeout(() => {
      setCopied(false);
    }, 1500);
    setCopied(true);
    navigator.clipboard.writeText(data).toLowercase();
  };
  return !copied ? (
    <Box onClick={copyToClipboard}>
      {' '}
      <img src={CopyIcon} alt="icon" />{' '}
    </Box>
  ) : (
    <img src={CopiedIcon} alt="icon" />
  );
};

export default CopyToClipboard;
