import React, { useState } from 'react';
import { Box, InputAdornment, Typography } from '@mui/material';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import { useTranslation } from 'react-i18next';
import i18next from 'i18next';
import { BetsModalDialogWrapper } from './style';
import BetsCard from './BetsCard';
// import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
// import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import CopyIcon from '../../../../assets/icons/Copy';
import CustomTextField from '../../../../components/Common_UI/CustomTextField/CustomTextField';
import CustomButtonIcon from '../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import CircleCheckIcon from '../../../../assets/icons/Circle-Check';
import CustomTooltip from '../../../../components/Common_UI/CustomTooltip';
import { openErrorToaster, openSuccessToaster } from '../../../../network/interceptors/handlers/toaster.helpers';

dayjs.extend(localizedFormat);

const BetsModalDialog = ({ transaction }) => {
  const [copied, setCopied] = useState(false);
  const { t } = useTranslation();
  const value = transaction.betslipId;

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      openSuccessToaster({ message: 'Bet Id copied' });
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error('Failed to copy text:', err);
      openErrorToaster({ message: 'Copy Failed' });
    }
  };

  return (
    <BetsModalDialogWrapper className="bets-modal-dialog">
      <Box className="text-wrap">
        <Box className="text-box">
          <Box className="text-wrap icon">
            <img src={transaction?.Bets[0]?.Sport?.iconUrl} alt="Currency" />{' '}
            <Typography variant="h6" className="bet-type-text">
              {transaction?.Bets[0]?.Sport?.sportName?.[i18next.language] || transaction?.Bets[0]?.Sport?.sportName?.en}
            </Typography>
          </Box>
          <Typography variant="h6" className="date-time-text">
            {t('betPlacedByUser', {
              userName: transaction.userName,
              date: dayjs(transaction.createdAt).format('MMM D, YYYY'),
              time: dayjs(transaction.createdAt).format('h:mm A'),
            })}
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
                  <CustomTooltip placement="top" title={t('copy')}>
                    <CustomButtonIcon onClick={handleClick} className={copied ? 'id-copied' : ''}>
                      {copied ? <CircleCheckIcon /> : <CopyIcon />}
                    </CustomButtonIcon>
                  </CustomTooltip>
                </InputAdornment>
              ),
            }}
          />
        </Box>
      </Box>

      <BetsCard showViewMoreBtn={false} showCashoutBtn={false} transaction={transaction} showAllBets />
      {/* <Box className="btn-box">
        <CustomButton buttonType="primary" fullWidth>
          Place 1 bet in my Bet Slip
        </CustomButton>
      </Box> */}
    </BetsModalDialogWrapper>
  );
};

export default BetsModalDialog;
