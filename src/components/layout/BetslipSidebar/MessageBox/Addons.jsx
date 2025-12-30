/* eslint-disable array-bracket-spacing */
import React, { useState } from 'react';
import { Box, CircularProgress, Popover, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
// import ChatRules from './ChatRules';
import useSettings from './hooks/useSettings';
// import CustomDialog from '../../../common-ui/CustomDialog/CustomDialog';
// import CustomSwitch from '../../../common-ui/CustomSwitch/CustomSwitch';

const Addons = () => {
  const {
    handleChatRules,
    // openChatRule,
    // toggleNotifications,
    toggleNotificationStatusLoading,
    // chatNotification,
    userData,
  } = useSettings();

  const { t } = useTranslation();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;

  return (
    <>
      <Box className="btn-box">
        {userData ? (
          <Typography
            aria-describedby={id}
            // variant="contained"
            variant="button"
            style={{ cursor: 'pointer' }}
            onClick={handleClick}
          >
            {t('settings')}
          </Typography>
        ) : (
          ''
        )}
        <Popover
          id={id}
          open={open}
          anchorEl={anchorEl}
          onClose={handleClose}
          anchorOrigin={{
            vertical: 'top',
            horizontal: 'left',
          }}
        >
          <Box padding="12px 5px 0 5px" textAlign="center">
            <Typography variant="body2">{t('HOME.NOTIFICATION_SETTING_MSG')}</Typography>
            {!toggleNotificationStatusLoading ? (
              'customer switch'
            ) : (
              // <CustomSwitch checked={chatNotification} onChange={toggleNotifications} />
              <CircularProgress />
            )}
          </Box>
        </Popover>
        <Typography variant="button" onClick={() => handleChatRules()} style={{ cursor: 'pointer' }}>
          {t('rules')}
        </Typography>
      </Box>
      {/* <CustomDialog
        dialogOpen={openChatRule}
        handleDialogClose={(event, reason) => {
          if (reason === 'backdropClick') {
            return;
          }
          handleChatRules();
        }}
        aria-labelledby="customized-dialog-title"
      >
        <ChatRules />
      </CustomDialog> */}
    </>
  );
};
export default Addons;
