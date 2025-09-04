import { useState } from 'react';
import { Tooltip } from '@mui/material';
import CopyIcon from '../../../assets/icons/Copy';
import CircleCheckIcon from '../../../assets/icons/Circle-Check';
import { openErrorToaster, openSuccessToaster } from '../../../network/interceptors/handlers/toaster.helpers';
import CopyButtonWrapper from './style';

const CustomCopyButton = ({ data, message }) => {
  const [copied, setCopied] = useState(false);

  const CopyButton = async () => {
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
      <CopyButtonWrapper className="copy-button" onClick={CopyButton}>
        <CopyIcon />
      </CopyButtonWrapper>
    </Tooltip>
  ) : (
    <Tooltip title="Copied" placement="top">
      <CopyButtonWrapper className="copy-button copied">
        <CircleCheckIcon className="copied" />
      </CopyButtonWrapper>
    </Tooltip>
  );
};

export default CustomCopyButton;
