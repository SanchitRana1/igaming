import React from 'react';
import { Box, Typography } from '@mui/material';
import ResponsibleGamblingContentCard from '../../../components/Common_UI/ResponsibleGamblingContentCard/ResponsibleGamblingContentCard';
import CustomButton from '../../../components/Common_UI/CustomButton/CustomButton';
import SelfExclusionModal from './modals/SelfExclusionModal';
import useResponsibleGambling from '../hooks/useResponsibleGambling';
import PasswordModal from './modals/PasswordModal';
import responsibleGamblingTextContent from './constant';

const SelfExclusion = () => {
  const {
    loading,
    selfExecutionLoading,
    isSelfExclusionModalOpen,
    isPasswordModalOpen,
    setSelfExclusionModalOpen,
    setPasswordModalOpen,
    handleSelfExclusion,
    handleSelfExclusionSubmit,
  } = useResponsibleGambling();
  return (
    <>
      <ResponsibleGamblingContentCard
        bgImgSrc={responsibleGamblingTextContent.bgImgSrc}
        brandLogo={responsibleGamblingTextContent.brandLogo}
        title="Self Exclusion"
        cardActions={
          <CustomButton buttonType="primary" onClick={() => setSelfExclusionModalOpen(!isSelfExclusionModalOpen)}>
            Request Self Exclusion
          </CustomButton>
        }
      >
        <Box className="text-box">
          <Typography variant="h5" className="heading-text">
            {responsibleGamblingTextContent.selfExclusionContent.headingText}
          </Typography>
          <Typography component="p" className="para-text">
            {responsibleGamblingTextContent.selfExclusionContent.paraText}
          </Typography>
        </Box>
      </ResponsibleGamblingContentCard>

      {isSelfExclusionModalOpen && (
        <SelfExclusionModal
          loading={selfExecutionLoading}
          handleClose={() => setSelfExclusionModalOpen(!isSelfExclusionModalOpen)}
          show={isSelfExclusionModalOpen}
          initialValues={{ selfExclusionType: '' }}
          handleSubmit={handleSelfExclusion}
        />
      )}
      {isPasswordModalOpen && (
        <PasswordModal
          loading={loading}
          handleClose={() => setPasswordModalOpen(!isPasswordModalOpen)}
          show={isPasswordModalOpen}
          initialValues={{ password: '' }}
          handlePasswordSubmit={handleSelfExclusionSubmit}
        />
      )}
    </>
  );
};

export default SelfExclusion;
