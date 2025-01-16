import {
  Accordion,
  // AccordionDetails,
  AccordionSummary,
  Box,
  Typography,
} from '@mui/material';
import { useSelector } from 'react-redux';
import React, { useRef } from 'react';
import { ChevronRightIcon } from '../../../../assets/icons';
// import CustomUploadFIle from '../../../../components/common-ui/CustomUploadFIle/CustomUploadFIle';
import { CHECK_IN_FLOW_NAME, KYC_STATUS } from '../../../../constants';
import LevelStatus from './LevelStatus';

const Level2And3 = ({ toggleCheckInModal }) => {
  const {
    kycIdStatus,
    levels: { LEVEL1, LEVEL2 },
    fetchStatusLoading,
  } = useSelector((state) => state.kyc);
  const level2Ref = useRef();

  return (
    <>
      <Accordion
        disabled={fetchStatusLoading || (kycIdStatus[ '2' ] === KYC_STATUS.DECLINED ? false : !LEVEL1 || LEVEL2)}
        expanded={false}
        onChange={() => toggleCheckInModal(CHECK_IN_FLOW_NAME.LEVEL2.id, level2Ref)}
      >
        <AccordionSummary
          ref={level2Ref}
          expandIcon={<ChevronRightIcon />}
          aria-controls="panel2bh-content"
          id="panel2bh-header"
        >
          <Box className="text-box">
            <Typography variant="subtitle1">
              Level 2
              <LevelStatus kycIdStatus={kycIdStatus[ '2' ]} level={false} fetchStatusLoading={fetchStatusLoading} />
            </Typography>
            <Typography variant="subtitle2">Submit a picture of your ID document</Typography>
          </Box>
        </AccordionSummary>
        {/* <AccordionDetails>
          <CustomUploadFIle overlaytext="Select from device" />
        </AccordionDetails> */}
      </Accordion>

      <Accordion
        onChange={toggleCheckInModal}
        disabled
        // onChange={handleChange('panel3')}
      >
        <AccordionSummary expandIcon={<ChevronRightIcon />} aria-controls="panel3bh-content" id="panel3bh-header">
          <Box className="text-box">
            <Typography variant="subtitle1">
              Level 3
              <LevelStatus kycIdStatus={kycIdStatus[ '2' ]} level={LEVEL2} fetchStatusLoading={fetchStatusLoading} />
            </Typography>
            <Typography variant="subtitle2">Take an Interactive selfie</Typography>
          </Box>
        </AccordionSummary>
        {/* <AccordionDetails>
          <CustomUploadFIle overlaytext="Interactive selfie" />
        </AccordionDetails> */}
      </Accordion>
    </>
  );
};

export default Level2And3;
