import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import CustomTextField from '../../../../components/Common_UI/CustomTextField/CustomTextField';
import RedeemCodeWrapper from './style';

const RedeemCode = () => {
  const { t } = useTranslation();

  return (
    <RedeemCodeWrapper className="redeem-code-wrapper">
      <Box className="redeem-code-section">
        <Box className="redeem-code-wrap">
          <Box className="redeem-code-box">
            <Box className="text-box">
              <Typography variant="h6" className="title-text">
                {t('claimSpecialBonusDescription')}
              </Typography>
            </Box>

            <Box className="redeem-code-form-box">
              <CustomTextField inputType="textField" placeholder={t('enterRedeemCodePlaceholder')} />
              <CustomButton buttonType="primary">{t('redeemCode')}</CustomButton>
            </Box>
          </Box>
        </Box>
      </Box>
    </RedeemCodeWrapper>
  );
};

export default RedeemCode;
