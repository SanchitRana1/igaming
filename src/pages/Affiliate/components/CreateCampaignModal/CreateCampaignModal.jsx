import React, { useState } from 'react';
import { Box } from '@mui/material';
import CustomModalDialog from '../../../../components/Common_UI/CustomModalDialog/CustomModalDialog';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import CustomTextField from '../../../../components/Common_UI/CustomTextField/CustomTextField';
import CreateCampaignModalWrapper from './style';

const CreateCampaignModal = () => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <CreateCampaignModalWrapper className="create-campaign-modal-wrapper">
      <Box className="modal-btn-box">
        <CustomButton buttonType="primary" onClick={handleOpen}>
          Create Campaign
        </CustomButton>
      </Box>

      <CustomModalDialog open={open} onClose={handleClose} fullWidth maxWidth="xs" dialogTitleContent="Create Campaign">
        <CreateCampaignModalWrapper>
          <Box className="form-box">
            <CustomTextField inputType="textField" inputLabel="Campaign Name" placeholder="Enter Campaign Name" />

            <CustomTextField
              inputType="textField"
              inputLabel="Code (Campaign ID)"
              placeholder="Enter Code (Campaign ID)"
            />

            <CustomButton buttonType="primary" fullWidth>
              Create Campaign
            </CustomButton>
          </Box>
        </CreateCampaignModalWrapper>
      </CustomModalDialog>
    </CreateCampaignModalWrapper>
  );
};

export default CreateCampaignModal;
