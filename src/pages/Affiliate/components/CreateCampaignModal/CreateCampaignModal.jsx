import React, { useState, useEffect } from 'react';
import { Box } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import CustomModalDialog from '../../../../components/Common_UI/CustomModalDialog/CustomModalDialog';
import CustomButton from '../../../../components/Common_UI/CustomButton/CustomButton';
import CustomTextField from '../../../../components/Common_UI/CustomTextField/CustomTextField';
import CreateCampaignModalWrapper from './style';
import { createCampaignStart } from '../../../../redux-saga/affiliate/affiliate.redux';

const CreateCampaignModal = () => {
  const [open, setOpen] = useState(false);
  const [campaignName, setCampaignName] = useState('');
  const [campaignCode, setCampaignCode] = useState('');

  const dispatch = useDispatch();
  const { createCampaignLoading, createCampaignSuccess } = useSelector((state) => state.affiliate);
  const { isLoggedIn } = useSelector((state) => state.auth || {});

  const generateCampaignCode = () => {
    const timestamp = Date.now().toString().slice(-6);
    const randomString = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `CAMP_${randomString}_${timestamp}`;
  };

  const handleOpen = () => {
    setOpen(true);
    setCampaignCode(generateCampaignCode());
  };
  const handleClose = () => {
    setOpen(false);
    setCampaignName('');
    setCampaignCode('');
  };

  const handleCreateCampaign = () => {
    if (!campaignName.trim() || !campaignCode.trim()) {
      return;
    }

    dispatch(
      createCampaignStart({
        name: campaignName,
        code: campaignCode,
      })
    );
  };

  useEffect(() => {
    if (createCampaignSuccess) {
      handleClose();
    }
  }, [createCampaignSuccess]);

  return (
    <CreateCampaignModalWrapper className="create-campaign-modal-wrapper">
      <Box className="modal-btn-box">
        <CustomButton buttonType="primary" onClick={handleOpen} disabled={!isLoggedIn}>
          Create Campaign
        </CustomButton>
      </Box>

      <CustomModalDialog open={open} onClose={handleClose} fullWidth maxWidth="xs" dialogTitleContent="Create Campaign">
        <CreateCampaignModalWrapper>
          <Box className="form-box">
            <CustomTextField
              inputType="textField"
              inputLabel="Campaign Name"
              placeholder="Enter Campaign Name"
              value={campaignName}
              onChange={(e) => setCampaignName(e.target.value)}
            />

            <CustomTextField
              inputType="textField"
              inputLabel="Code (Campaign ID)"
              placeholder="Enter Code (Campaign ID)"
              value={campaignCode}
              onChange={(e) => setCampaignCode(e.target.value)}
            />

            <CustomButton
              buttonType="primary"
              fullWidth
              onClick={handleCreateCampaign}
              disabled={createCampaignLoading || !campaignName.trim() || !campaignCode.trim()}
            >
              {createCampaignLoading ? 'Creating...' : 'Create Campaign'}
            </CustomButton>
          </Box>
        </CreateCampaignModalWrapper>
      </CustomModalDialog>
    </CreateCampaignModalWrapper>
  );
};

export default CreateCampaignModal;
