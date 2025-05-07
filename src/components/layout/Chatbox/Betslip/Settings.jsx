import { Box, Button, Card, CardContent, Grow, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import React from 'react';
// import CustomRadio from '../../../common-ui/CustomRadio/CustomCheckbox';
// import CustomDialog from '../../../common-ui/CustomDialog/CustomDialog';
import { toggleBetslipSettings } from '../../../../redux-saga/UI/UI.redux';
import { setQuickBet } from '../../../../redux-saga/sportsbook/betslip/betslip.redux';
import CustomButton from '../../../Common_UI/CustomButton/CustomButton';

const Settings = () => {
  const dispatch = useDispatch();
  const openBetslipSettings = useSelector((state) => state.UI.openBetslipSettings);
  const quickBet = useSelector((state) => state.sportsbook.betslip.quickBet);

  const toggleModal = () => {
    dispatch(toggleBetslipSettings());
  };

  const handleQuickBetSwitch = () => {
    dispatch(setQuickBet(!quickBet));
  };

  return (
    <Grow in={openBetslipSettings} unmountOnExit mountOnEnter>
      <Box className="action-box odds-changes-radio-box">
        <Card>
          <CardContent>
            {/* <Box className="radio-box">
              <CustomRadio labelPlacement="start" label="Accept any odds changes" />
              <CustomRadio labelPlacement="start" label="Accept higher odds changes" />
              <CustomRadio labelPlacement="start" label="Don’t accept odds changes" />
            </Box> */}
            <Box className="quick-bet-switch">
              <Typography variant="span">Quick Bets</Typography>
              <CustomButton checked={quickBet} onChange={handleQuickBetSwitch} />
            </Box>
            <Button onClick={toggleModal} className="action-btn">
              X
            </Button>
          </CardContent>
        </Card>
      </Box>
    </Grow>
  );
};

export default Settings;
