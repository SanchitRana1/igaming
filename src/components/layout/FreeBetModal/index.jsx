import React, { useState } from 'react';
import { Box, Link, Typography } from '@mui/material';
import BrandLogo from '@stock-images/brand-logo-white.webp';
import CustomModalDialog from '../../Common_UI/CustomModalDialog/CustomModalDialog';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import InfoIcon from '../../../assets/icons/Info';
import FreeBetModalWrapper from './style';

const FreeBetModal = () => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);

  const handleClose = (value) => {
    console.log('Closed with value:', value);
    setOpen(false);
  };

  return (
    <>
      <CustomButton buttonType="secondary" onClick={handleOpen}>
        Free Bet
      </CustomButton>

      <CustomModalDialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
        dialogTitleContent={
          <Box className="brand-logo-box">
            <img src={BrandLogo} alt="Brand Logo" />
          </Box>
        }
        customModalDialog="bet-details-modal-dialog"
      >
        <FreeBetModalWrapper>
          <Box className="free-bet-wrap">
            <Box className="free-bet-box">
              <Box className="banner-wrap">
                <Box className="banner-box">
                  <img src="/assets/images/stock-images/free-bet-banner-character-img.webp" alt="Icon" />
                </Box>
              </Box>

              <Box className="text-box">
                <Typography variant="h6" className="title-text">
                  Sports Match Deposit up to $100
                </Typography>
                <Typography variant="body1" className="para-text">
                  Deposit up to $100 and we will match your deposit in Sports free bets
                </Typography>
              </Box>

              <Box className="list-text-wrap">
                <Box className="list-text-box">
                  <Typography component="span" className="label-text">
                    Free Bet Amount:
                  </Typography>
                  <Typography component="span" className="detail-text">
                    Up to $5.00
                  </Typography>
                </Box>

                <Box className="list-text-box">
                  <Typography component="span" className="label-text">
                    Activation Requirement:
                  </Typography>
                  <Typography component="span" className="detail-text">
                    Minimum deposit of $ to participate
                  </Typography>
                </Box>
              </Box>

              <Box className="btn-box">
                <CustomButton fullWidth buttonType="primary">
                  Go to Wallet
                </CustomButton>
              </Box>

              <Box className="bottom-text-box">
                <Link href="/" className="link-text">
                  Terms & conditions
                </Link>

                <Typography variant="body1" className="info-text">
                  <InfoIcon />
                  Check your free bet balance in your wallet.
                </Typography>
              </Box>
            </Box>
          </Box>
        </FreeBetModalWrapper>
      </CustomModalDialog>
    </>
  );
};

export default FreeBetModal;
