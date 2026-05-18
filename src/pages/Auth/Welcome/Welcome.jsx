import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { setOpenAuthPopup } from '@reduxSaga/auth/auth.redux';
import CustomAccordion from '../../../components/Common_UI/CustomAccordion/CustomAccordion';
// import CustomButtonIcon from '../../../components/Common_UI/CustomButton/CustomButtonIcon';
import faqTextContent from './constant';
import AuthFormWrapper from '../style';
import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';
import DepositModal from '../../../components/Common_Sections/DepositModalSection';

const Welcome = () => {
  setOpenAuthPopup(false);
  const navigate = useNavigate();
  const {
    faqAccordionData,
    // welcomeSocialContent
  } = faqTextContent;
  const [expandedPanels, setExpandedPanels] = useState({}); // Store multiple expanded states

  const handleAccordionChange = (panelId) => {
    setExpandedPanels((prev) => ({
      ...prev,
      [panelId]: !prev[panelId], // Toggle only the clicked panel
    }));
  };
  const [openDepositModal, setOpenDepositModal] = useState(false);
  const handleOpenDepositModal = () => setOpenDepositModal(true);
  const handleCloseDepositModal = () => setOpenDepositModal(false);

  return (
    <AuthFormWrapper>
      <Box className="auth-form-box auth-welcome-box">
        <Box className="text-box">
          <Typography variant="h6" className="title-text">
            Welcome to Betski Casino
          </Typography>
          <Typography variant="body1" className="para-text">
            Your Premium online casino experience.
          </Typography>
        </Box>

        <Box className="brand-logo-wrap">
          <Box className="brand-logo-box" onClick={() => navigate('/')} sx={{ cursor: 'pointer' }}>
            <img src="/assets/images/stock-images/brand-logo-white.webp" alt="Brand Logo" />
          </Box>
        </Box>

        {faqAccordionData.map(({ id, title, content }) => (
          <CustomAccordion
            key={id}
            panelId={id}
            expanded={!!expandedPanels[id]} // Convert undefined to false
            onChange={() => handleAccordionChange(id)}
            disabled={false}
            titleText={title}
            accordionContent={content}
          />
        ))}

        <Box className="welcome-social-box">
          {/* {welcomeSocialContent.map((social, idx) => (
            <CustomButtonIcon
              key={social.href || idx}
              component="a"
              href={social.href}
              target={social.external ? '_blank' : '_self'}
              rel={social.external ? 'noopener noreferrer' : ''}
            >
              {social.socialIcon}
            </CustomButtonIcon>
          ))} */}
          <CustomButton buttonType="primary" onClick={handleOpenDepositModal}>
            Deposit Now
          </CustomButton>
        </Box>
      </Box>
      <DepositModal open={openDepositModal} onClose={handleCloseDepositModal} />
    </AuthFormWrapper>
  );
};

export default Welcome;
