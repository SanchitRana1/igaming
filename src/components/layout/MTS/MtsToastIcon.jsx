import { Button, SvgIcon } from '@mui/material';
// import { Link } from 'react-router-dom';
import React from 'react';
import { useNavigate } from 'react-router-dom';
// import { BetslipIcon } from '../../../assets/icons';
import MtsToastWrapper from './style';

const MtsToastIcon = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/sportsbook/mybets');
  };

  return (
    <MtsToastWrapper>
      <SvgIcon component={Button} onClick={handleClick}>
        {/* <BetslipIcon /> */}
      </SvgIcon>
    </MtsToastWrapper>
  );
};

export default MtsToastIcon;
