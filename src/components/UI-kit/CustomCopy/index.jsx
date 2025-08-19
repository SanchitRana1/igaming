import { useState } from 'react';
import { Box, Tooltip } from '@mui/material';
import CopyIcon from '../../../assets/icons/Copy';
import CircleCheckIcon from '../../../assets/icons/Circle-Check';
import { openErrorToaster, openSuccessToaster } from '../../../network/interceptors/handlers/toaster.helpers';

const CopyToClipboard = ({ data, message }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    if (copied) return;
    try {
      await navigator.clipboard.writeText(data);
      openSuccessToaster({ message: message || 'Copied!' });
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 1500);
    } catch (err) {
      console.error('Failed to copy text:', err);
      openErrorToaster({ message: 'Copy Failed' });
    }
  };
  return !copied ? (
    <Tooltip title="Copy" placement="top">
      <Box
        className="copy-icon-box"
        onClick={copyToClipboard}
        sx={(theme) => ({
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          cursor: 'pointer',
          svg: {
            width: theme.spacing(1),
            height: theme.spacing(1),
            fill: `rgba(${theme.palette.brightGray.mainOpacity}, 0.5)`,
          },
        })}
      >
        <CopyIcon />
      </Box>
    </Tooltip>
  ) : (
    <Tooltip title="Copied" placement="top">
      <Box
        className="copy-icon-box"
        sx={(theme) => ({
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          cursor: 'default',
          svg: {
            width: theme.spacing(1),
            height: theme.spacing(1),
            fill: theme.palette.success.main,
          },
        })}
      >
        <CircleCheckIcon className="copied" />
      </Box>
    </Tooltip>
  );
};

export default CopyToClipboard;
