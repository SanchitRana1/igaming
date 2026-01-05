import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';
import CustomModalDialog from '../../../../Common_UI/CustomModalDialog/CustomModalDialog';
import ChevronRightIcon from '../../../../../assets/icons/Chevron-Right';
import TipInformationWrapper from './style';

const imgPath = '/assets/images/stock-images/';

const infoList = [
  {
    labelText: 'Sender',
    infoIcon: `${imgPath}pane-gold-img.webp`,
    infoText: 'Persiaking',
  },
  {
    labelText: 'Receiver',
    infoIcon: `${imgPath}pane-diamond-img.webp`,
    infoText: 'Muspartans',
  },
  {
    labelText: 'Tip Amount',
    infoIcon: `${imgPath}currency-dollar-img.webp`,
    infoText: '$451.8',
  },
];

const TipInformation = () => {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <>
      <TipInformationWrapper className="tip-information-wrapper">
        <Box className="user-box">
          <Box className="user-icon-box">
            <img src={`${imgPath}pane-silver-img.webp`} alt="Icon" />
          </Box>

          <Typography variant="h6" className="user-name-text">
            Darkmen:
          </Typography>

          <Typography variant="h6" className="tip-text">
            Tipped{' '}
            <Typography variant="h6" className="mention-text">
              @UserAman
            </Typography>
          </Typography>
        </Box>

        <CustomButton
          buttonType="quaternary"
          fullWidth
          startIcon={<img src={`${imgPath}pane-ruby-img.webp`} alt="Icon" />}
          endIcon={<ChevronRightIcon />}
          onClick={handleOpen}
          className="tip-info-btn"
        >
          $451.8
        </CustomButton>
      </TipInformationWrapper>

      <CustomModalDialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="xs"
        dialogTitleContent="Tip Information"
        customModalDialog="tip-information-modal-dialog"
      >
        <Box className="tip-information-box">
          {infoList.map((item, index) => {
            const { infoText, infoIcon, labelText } = item;

            return (
              <Box key={index} className="tip-information-list-item">
                <Typography variant="h6" className="label-text">
                  {labelText}
                </Typography>

                <Box className="info-box">
                  <Box className="info-icon-box">
                    <img src={infoIcon} alt={infoText} />
                  </Box>
                  <Typography variant="h6" className="info-text">
                    {infoText}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </CustomModalDialog>
    </>
  );
};

export default TipInformation;
