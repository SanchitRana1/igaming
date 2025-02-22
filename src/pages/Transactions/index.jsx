import React from 'react';
import './transactions.scss';
import { Box, useMediaQuery } from '@mui/material';
import CustomTabs from '../../components/Common_UI/CustomTabs/CustomTabs';
import usePaymentTransactionsHooks from './hooks/usePaymentTransactionHook';

const TransactionsSection = ({ handleClose }) => {
  const isSmallScreen = useMediaQuery('(max-width: 900px)');

  const { linkTabs, linkTabPanels } = usePaymentTransactionsHooks({ handleClose });

  return (
    <Box className="account-section">
      <Box className="account-wrap">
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
