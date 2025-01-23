import {
  Accordion,
  // AccordionDetails,
  AccordionSummary,
  Box,
  Typography,
} from '@mui/material';
import React, { useRef } from 'react';
import { useSelector } from 'react-redux';
import { ChevronRightIcon } from '../../../../assets/icons';
// import CustomUploadFIle from '../../../../components/common-ui/CustomUploadFIle/CustomUploadFIle';
import { CHECK_IN_FLOW_NAME, KYC_STATUS } from '../../../../constants';
import LevelStatus from './LevelStatus';

const Level5 = ({ toggleCheckInModal }) => {
  const {
    kycIdStatus,
    levels: { LEVEL4, LEVEL5 },
    fetchStatusLoading,
  } = useSelector((state) => state.kyc);
  const level5Ref = useRef();

  return (
    <Accordion
      disabled={fetchStatusLoading || (kycIdStatus[ '5' ] === KYC_STATUS.DECLINED ? false : !LEVEL4 || LEVEL5)}
      onChange={() => toggleCheckInModal(CHECK_IN_FLOW_NAME.LEVEL5.id, level5Ref)}
      expanded={false}
    >
      <AccordionSummary
        ref={level5Ref}
        expandIcon={<ChevronRightIcon />}
        aria-controls="panel5bh-content"
        id="panel4bh-header"
      >
        <Box className="text-box">
          <Typography variant="subtitle1">
            Level 5
            <LevelStatus kycIdStatus={kycIdStatus[ '5' ]} level={false} fetchStatusLoading={fetchStatusLoading} />
          </Typography>
          <Typography variant="subtitle2">Provide documentation for source of funds</Typography>
        </Box>
      </AccordionSummary>
      {/* <AccordionDetails>
        <CustomUploadFIle overlaytext="Source of funds" />
      </AccordionDetails> */}
    </Accordion>
  );
};

export default Level5;
