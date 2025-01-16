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

const Level4 = ({ toggleCheckInModal }) => {
  const {
    kycIdStatus,
    levels: { LEVEL3, LEVEL4 },
    fetchStatusLoading,
  } = useSelector((state) => state.kyc);
  const level4Ref = useRef();

  return (
    <Accordion
      disabled={fetchStatusLoading || (kycIdStatus[ '4' ] === KYC_STATUS.DECLINED ? false : !LEVEL3 || LEVEL4)}
      onChange={() => toggleCheckInModal(CHECK_IN_FLOW_NAME.LEVEL4.id, level4Ref)}
      expanded={false}
    >
      <AccordionSummary
        ref={level4Ref}
        expandIcon={<ChevronRightIcon />}
        aria-controls="panel4bh-content"
        id="panel4bh-header"
      >
        <Box className="text-box">
          <Typography variant="subtitle1">
            Level 4
            <LevelStatus kycIdStatus={kycIdStatus[ '4' ]} level={false} fetchStatusLoading={fetchStatusLoading} />
          </Typography>
          <Typography variant="subtitle2">Proof of residential address with matching id</Typography>
        </Box>
      </AccordionSummary>
      {/* <AccordionDetails>
        <CustomUploadFIle overlaytext="Residential address" />
      </AccordionDetails> */}
    </Accordion>
  );
};

export default Level4;
