import { useState } from 'react';
import { Box } from '@mui/material';
import CopyIcon from '../../../assets/icons/Copy';
import CircleCheckIcon from '../../../assets/icons/Circle-Check';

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
    <Box className="copy-icon-box" onClick={copyToClipboard}>
      <CopyIcon />
    </Box>
  ) : (
    <Box className="copy-icon-box" onClick={copyToClipboard}>
      <CircleCheckIcon className="copied" />
    </Box>
  );
};

export default CopyToClipboard;
