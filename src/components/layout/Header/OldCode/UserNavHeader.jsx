import React from 'react';
import { Box } from '@mui/material';
import { Link } from 'react-router-dom';
import { UserNavHeaderWrapper } from './style';
import { CustomSkewMainButton } from '../../../common-ui/CustomButtons/CustomButton';
import { StarIcon } from '../../../../assets/icons';
import Wallet from './Wallet';
import AccountDropdown from './AccountDropdown';
import Cashier from './Cashier';
import DepositBonusTncConfirmationModal from './Payments/Deposit/DepositBonusTncConfirmationModal';

const UserNavHeader = ({ userData, toggleDrawer }) => (
  <UserNavHeaderWrapper className="user-nav-header-wrap">
    <Box className="btn-box">
      <Box className="btn-grp">
        <Wallet />
        <Cashier userData={userData} />
        <DepositBonusTncConfirmationModal />
      </Box>
      <CustomSkewMainButton component={Link} to="/rewards" className="star-btn">
        <StarIcon />
      </CustomSkewMainButton>
    </Box>
    <AccountDropdown userData={userData} toggleDrawer={toggleDrawer} />
  </UserNavHeaderWrapper>
);

export default UserNavHeader;
