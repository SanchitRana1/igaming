import { Box } from '@mui/material';
import React from 'react';
import CustomHeading from '../../../../components/Common_UI/CustomHeading/CustomHeading';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import vipPageTextContent from '../../constant';
import VIPPerksWrapper from './style';

const VIPPerks = () => {
  const { headingText, rows, columns } = vipPageTextContent.vipPerksTableContent;

  return (
    <VIPPerksWrapper className="vip-perks-wrapper">
      <Box className="vip-perks-section">
        <Box className="vip-perks-wrap">
          <CustomHeading headingText={headingText} />

          <CustomTable stickyHeader columns={columns} data={rows} />
        </Box>
      </Box>
    </VIPPerksWrapper>
  );
};

export default VIPPerks;
