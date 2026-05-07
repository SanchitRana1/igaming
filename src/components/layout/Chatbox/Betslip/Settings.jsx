import React, { useEffect, useState } from 'react';
import { Box, FormControlLabel, Radio, RadioGroup, Typography, useTheme } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import CustomModalDialog from '../../../Common_UI/CustomModalDialog/CustomModalDialog';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';
import SettingIcon from '../../../../assets/icons/Setting';
import { toggleBetslipSettings } from '../../../../redux-saga/UI/UI.redux';
import {
  fetchBetslipSettingStart,
  updateBetslipSettingStart,
} from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
import { SettingsContent } from './style';

const Settings = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const dispatch = useDispatch();
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const openBetslipSettings = useSelector((state) => state.UI.openBetslipSettings);
  const oddsChangeSetting = useSelector((state) => state.sportsbook.betslip.oddsChangeSetting);
  const betslipSettingLoading = useSelector((state) => state.sportsbook.betslip.betslipSettingLoading);
  const [selectedValue, setSelectedValue] = useState(oddsChangeSetting || 'none');

  useEffect(() => {
    if (openBetslipSettings) {
      dispatch(fetchBetslipSettingStart());
    }
  }, [openBetslipSettings, dispatch]);

  // Sync local state when the redux value updates (e.g. after fetch)
  useEffect(() => {
    setSelectedValue(oddsChangeSetting || 'none');
  }, [oddsChangeSetting]);

  const handleClose = () => {
    setSelectedValue(oddsChangeSetting || 'none');
    dispatch(toggleBetslipSettings());
  };

  const handleOddsChange = (event) => {
    setSelectedValue(event.target.value);
  };

  const handleApply = () => {
    dispatch(updateBetslipSettingStart(selectedValue || 'none'));
    dispatch(toggleBetslipSettings());
  };

  if (!isLoggedIn) {
    return null;
  }

  return (
    <CustomModalDialog
      open={openBetslipSettings}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      customModalDialog="betslip-settings-modal"
      dialogTitleContent={
        <Box className="dialog-title-text">
          <SettingIcon />
          <Typography component="span">{t('betSlipSettingsTitle')}</Typography>
        </Box>
      }
    >
      <SettingsContent>
        <Box className="section">
          <Typography className="section-title">{t('oddsChangeSettings')}</Typography>
          {/* <Divider sx={{ borderColor: theme.palette.policeBlue.main }} /> */}
          <Box className="options-card">
            <RadioGroup value={selectedValue} onChange={handleOddsChange}>
              <FormControlLabel
                value="accept_all"
                disabled={betslipSettingLoading}
                control={
                  <Radio
                    size="small"
                    sx={{
                      color: theme.palette.brightGray.main,
                      '&.Mui-checked': { color: theme.palette.secondary.main },
                    }}
                  />
                }
                className="radio-option"
                label={t('acceptAllOddsChanges')}
              />
              <FormControlLabel
                value="accept_higher"
                disabled={betslipSettingLoading}
                control={
                  <Radio
                    size="small"
                    sx={{
                      color: theme.palette.brightGray.main,
                      '&.Mui-checked': { color: theme.palette.secondary.main },
                    }}
                  />
                }
                className="radio-option"
                label={t('acceptHigherOddsOnly')}
              />
              <FormControlLabel
                value="none"
                disabled={betslipSettingLoading}
                control={
                  <Radio
                    size="small"
                    sx={{
                      color: theme.palette.brightGray.main,
                      '&.Mui-checked': { color: theme.palette.secondary.main },
                    }}
                  />
                }
                className="radio-option"
                label={t('noOddsChangeAccepted')}
              />
            </RadioGroup>
          </Box>
        </Box>

        <Box className="actions">
          <CustomButton
            buttonType="primary"
            onClick={handleApply}
            sx={{ width: '100%' }}
            disabled={betslipSettingLoading}
          >
            {t('apply')}
          </CustomButton>
        </Box>
      </SettingsContent>
    </CustomModalDialog>
  );
};

export default Settings;
