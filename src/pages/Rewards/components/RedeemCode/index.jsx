import React, { useState, useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { openErrorToaster } from '../../../../network/interceptors/handlers/toaster.helpers';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import CustomTextField from '../../../../components/Common_UI/CustomTextField/CustomTextField';
import { redeemCodeStart, resetRedeemCodeState } from '../../../../redux-saga/bonus/bonus.redux';
import RedeemCodeWrapper from './style';

const RedeemCode = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [redeemCode, setRedeemCode] = useState('');

  const { redeemCodeLoading, redeemCodeSuccess } = useSelector((state) => state.bonuses);

  useEffect(() => {
    if (redeemCodeSuccess) {
      setRedeemCode('');
      dispatch(resetRedeemCodeState());
    }
  }, [redeemCodeSuccess, dispatch]);

  const handleRedeemCode = () => {
    if (!redeemCode.trim()) {
      openErrorToaster({ message: t('pleaseEnterRedeemCode') });
      return;
    }
    dispatch(redeemCodeStart({ code: redeemCode }));
  };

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
              <CustomTextField
                inputType="textField"
                placeholder={t('enterRedeemCodePlaceholder')}
                value={redeemCode}
                onChange={(e) => setRedeemCode(e.target.value)}
              />
              <CustomButton buttonType="primary" onClick={handleRedeemCode} disabled={redeemCodeLoading}>
                {redeemCodeLoading ? t('redeeming') : t('redeemCode')}
              </CustomButton>
            </Box>
          </Box>
        </Box>
      </Box>
    </RedeemCodeWrapper>
  );
};

export default RedeemCode;
