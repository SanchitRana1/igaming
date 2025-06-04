import React, { useState } from 'react';
import { Box, Grid, Typography } from '@mui/material';
import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';
import ExclamationCircleIcon from '../../../../../assets/icons/Exclamation-Circle';
import CustomTextField from '../../../../Common_UI/CustomTextField/CustomTextField';
import { BuyCryptoWrapper, CommonStyleWrapper } from './style';

const BuyCrypto = () => {
  const [agreed, setAgreed] = useState(false);

  const handleCheckboxChange = (event) => {
    setAgreed(event.target.checked);
  };

  return (
    <CommonStyleWrapper className="common-style-wrapper">
      <BuyCryptoWrapper className="buy-crypto-wrapper">
        <Grid container spacing={1}>
          <Grid item md={12} sm={12} xs={12} us={12}>
            <Box className="note-text-box success-box">
              <ExclamationCircleIcon />
              <Typography variant="body1" className="text">
                Depending on the blockchain, the deposit may take a few minutes to 1 hour to arrive.
              </Typography>
            </Box>
          </Grid>

          <Grid item md={12} sm={12} xs={12} us={12}>
            <CustomTextField
              inputType="checkboxField"
              checkboxLabel={
                <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}>
                  I have read and agree to the
                  <CustomButton buttonType="textButton">disclaimer</CustomButton>.
                </Box>
              }
              value={agreed}
              onChange={handleCheckboxChange}
              defaultChecked={false}
              name="termsAgreement"
              labelPlacement="end" // optional: 'end' | 'start' | 'top' | 'bottom'
            />
          </Grid>

          <Grid item md={12} sm={12} xs={12} us={12}>
            <CustomButton buttonType="primary" fullWidth>
              Buy Crypto
            </CustomButton>
          </Grid>
        </Grid>
      </BuyCryptoWrapper>
    </CommonStyleWrapper>
  );
};

export default BuyCrypto;
