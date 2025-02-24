import React from 'react';
import { Box, useMediaQuery } from '@mui/material';
import CustomTabs from '@component/Common_UI/CustomTabs/CustomTabs';
import CustomSectionHeading from '@component/Common_UI/CustomSectionHeading/CustomSectionHeading';
import SettingIcon from '@assets/icons/Setting';
import usePaymentTransactionsHooks from '../../hooks/usePaymentTransactionHook';

const TransactionsSection = ({ handleClose }) => {
  const isSmallScreen = useMediaQuery('(max-width: 900px)');

  const { linkTabs, linkTabPanels } = usePaymentTransactionsHooks({ handleClose });

  return (
    <Box className="account-section">
      <Box className="account-wrap">
        <CustomSectionHeading headingIcon={<SettingIcon />} headingText="Settings" />

        <CustomTabs
          tabs={linkTabs}
          tabPanels={linkTabPanels}
          defaultValue={0}
          useButtonTabs={false}
          variant="fullWidth"
          orientation={isSmallScreen ? 'vertical' : 'horizontal'}
        />
      </Box>
    </Box>
  );
};

export default TransactionsSection;
