import { Dialog, DialogContent, DialogTitle, IconButton } from '@mui/material';

import React from 'react';
import CloseIcon from '../../../assets/SVGs/components/CloseIcon';

const CommonModal = ({
  openModal = false,
  toggleModal,
  openFullScreen = false,
  maxWidth = 'md',
  fullWidth = false,
  className = '',
  ContentComponent = null,
  TitleComponent = null,
  OtherComponent = null,
}) => (
  <Dialog
    fullScreen={openFullScreen}
    onClose={(event, reason) => {
      if (reason === 'backdropClick') {
        return;
      }
      toggleModal();
    }}
    open={openModal}
    maxWidth={maxWidth}
    fullWidth={fullWidth}
    className={`common-mui-modal ${ className }`}
  >
    <IconButton className="modal-close-button" onClick={() => toggleModal()}>
      <CloseIcon color="#000" width="22px" height="22px" />
    </IconButton>
    {TitleComponent ? (
      <DialogTitle>
        <TitleComponent />
      </DialogTitle>
    ) : null}
    {ContentComponent ? (
      <DialogContent>
        <ContentComponent />
      </DialogContent>
    ) : null}
    {OtherComponent ? <OtherComponent /> : null}
  </Dialog>
);

export default CommonModal;
