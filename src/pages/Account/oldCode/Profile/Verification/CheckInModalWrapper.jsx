import React from 'react';
import { useSelector } from 'react-redux';
import CustomDialog from '../../../../components/common-ui/CustomDialog/CustomDialog';
import CheckInModal from './CheckInModal';

const CheckInModalWrapper = ({ toggleCheckInModal }) => {
  const { activeLevel, kycData } = useSelector((state) => state.kyc);

  return (
    <CustomDialog
      dialogOpen={!!activeLevel}
      handleDialogClose={(event, reason) => {
        if (reason === 'backdropClick') {
          return;
        }
        toggleCheckInModal(null);
      }}
      aria-labelledby="customized-dialog-title"
    >
      <CheckInModal toggleCheckInModal={toggleCheckInModal} kycData={kycData} activeLevel={activeLevel} />
    </CustomDialog>
  );
};

export default CheckInModalWrapper;
