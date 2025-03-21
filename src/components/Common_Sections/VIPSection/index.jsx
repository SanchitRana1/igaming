import React from 'react';
import { Box, Typography } from '@mui/material';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import VIPWrapper from './style';

const VIPSection = (props) => {
  const { vipSectionRow, titleText, paraText, btnText, cardContent } = props;

  return (
    <VIPWrapper className="vip-wrapper">
      <Box className={`vip-section ${vipSectionRow ? 'vip-section-row' : ''}`}>
        <Box className="vip-wrap">
          <Box className="vip-box">
            <Box className="text-box">
              {titleText && (
                <Typography variant="h2" className="title-text">
                  {titleText}
                </Typography>
              )}
              {paraText && (
                <Typography component="p" className="para-text">
                  {paraText}
                </Typography>
              )}
              {btnText && <CustomButton buttonType="primary">{btnText}</CustomButton>}
            </Box>

            {cardContent && cardContent.length > 0 && (
              <Box className="vip-cards-grid">
                {cardContent.map((card) => (
                  <Box className="vip-card" key={card}>
                    <Box className="card-header">
                      <Box className="icon-box">{card.headerIcon}</Box>
                      <Typography variant="h6" className="header-text">
                        {card.headerText}
                      </Typography>
                    </Box>

                    <Box className="card-body">
                      <Typography component="p" className="body-text">
                        {card.bodyText}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </VIPWrapper>
  );
};

export default VIPSection;
