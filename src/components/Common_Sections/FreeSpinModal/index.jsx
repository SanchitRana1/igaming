import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import BrandLogo from '@stock-images/brand-logo-white.webp';
import CustomModalDialog from '../../Common_UI/CustomModalDialog/CustomModalDialog';
// import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import CustomGameCard from '../../Common_UI/CustomGameCard';
import FreeSpinModalWrapper from './style';
import InfoIcon from '../../../assets/icons/Info';

const imgPath = '/assets/images/stock-images/';

const FreeSpinModal = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* <CustomButton buttonType="secondary" onClick={() => setOpen(true)}>
        Free Spin
      </CustomButton> */}

      <CustomModalDialog
        open={open}
        onClose={() => setOpen(false)}
        fullWidth
        maxWidth="sm"
        dialogTitleContent={
          <Box className="brand-logo-box">
            <img src={BrandLogo} alt="Brand Logo" />
          </Box>
        }
        customModalDialog="free-spin-modal-dialog"
      >
        <FreeSpinModalWrapper>
          <Box className="free-spin-wrap">
            <Box className="free-spin-box">
              <Box className="character-img-box">
                <img src={`${imgPath}free-spin-character-img.webp`} alt="Icon" />
              </Box>

              <Box className="title-text-box">
                <Typography variant="h6" className="title-text">
                  You’ve Got Free Spins!
                </Typography>
                <Typography variant="body1" className="para-text">
                  Good news! You have free spins waiting for you. Complete the requirement and start spinning instantly.
                </Typography>
              </Box>

              <Box className="banner-wrap">
                <Typography variant="h6" className="banner-text">
                  Only <Typography component="span">selected games</Typography> are eligible for free spins
                </Typography>

                <Box className="game-card-box">
                  <CustomGameCard
                    gameImgSrc={`${imgPath}default-game-img.webp`}
                    // noPlayBtn
                  />
                </Box>
              </Box>

              <Box className="free-spin-details-statistics-box">
                <Box className="text-box">
                  <Typography component="span" className="label-text">
                    Free Spins Available
                  </Typography>
                  <Typography variant="h6" className="text">
                    20 Spins
                  </Typography>
                </Box>

                <Box className="text-box">
                  <Typography component="span" className="label-text">
                    Value per Spin
                  </Typography>
                  <Typography variant="h6" className="text">
                    $0.10
                  </Typography>
                </Box>

                <Box className="text-box">
                  <Typography component="span" className="label-text">
                    Total Free Spin Value
                  </Typography>
                  <Typography variant="h6" className="text">
                    <img src={`${imgPath}betski-coin.webp`} alt="" />
                    2.00
                  </Typography>
                </Box>
              </Box>

              <Box className="bottom-text-box">
                <Typography variant="body1" className="info-text">
                  <InfoIcon />
                  Make a minimum deposit of $1 or more to activate your free spins.
                </Typography>
              </Box>
            </Box>
          </Box>
        </FreeSpinModalWrapper>
      </CustomModalDialog>
    </>
  );
};

export default FreeSpinModal;
