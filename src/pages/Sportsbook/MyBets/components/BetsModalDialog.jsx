import React, { useState } from 'react';
import { Box, InputAdornment, Typography } from '@mui/material';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import { BetsModalDialogWrapper } from './style';
import BetsCard from './BetsCard';
// import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import CopyIcon from '../../../../assets/icons/Copy';
import CustomTextField from '../../../../components/Common_UI/CustomTextField/CustomTextField';
import CustomButtonIcon from '../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import CircleCheckIcon from '../../../../assets/icons/Circle-Check';

dayjs.extend(localizedFormat);

const BetsModalDialog = ({ transaction }) => {
  const [copied, setCopied] = useState(false);
  const value = transaction.betslipId;

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };

  return (
    <BetsModalDialogWrapper className="bets-modal-dialog">
      <Box className="text-wrap">
        <Box className="text-box">
          <Typography variant="h6" className="bet-type-text">
            Sports
          </Typography>
          <Typography variant="h6" className="date-time-text">
            {`This bet was placed by user on ${dayjs(transaction.createdAt).format('MMM D, YYYY')} at ${dayjs(transaction.createdAt).format('h:mm A')}.`}
          </Typography>

          <CustomTextField
            inputType="textField"
            placeholder={value}
            value={value}
            readOnly
            InputProps={{
              startAdornment: <InputAdornment position="start">ID :</InputAdornment>,
              endAdornment: (
                <InputAdornment position="end">
                  <CustomButtonIcon onClick={handleClick} className={copied ? 'id-copied' : ''}>
                    {copied ? <CircleCheckIcon /> : <CopyIcon />}
                  </CustomButtonIcon>
                </InputAdornment>
              ),
            }}
          />
        </Box>
      </Box>

      <BetsCard showViewMoreBtn={false} showCashoutBtn={false} transaction={transaction} />

      {/* <Box className="btn-box">
        <CustomButton buttonType="primary" fullWidth>
          Place 1 bet in my Bet Slip
        </CustomButton>
      </Box> */}
    </BetsModalDialogWrapper>
  );
};

export default BetsModalDialog;
