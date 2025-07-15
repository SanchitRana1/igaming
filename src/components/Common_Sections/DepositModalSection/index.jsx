import React, { useState } from 'react';
import DepositModalWrapper from './style';
import CustomModalDialog from '../../Common_UI/CustomModalDialog/CustomModalDialog';
import CustomButton from '../../Common_UI/CustomButton/CustomButton';
import CustomTabs from '../../Common_UI/CustomTabs/CustomTabs';
import CryptoTabContent from './components/CryptoTabContent';
import FiatTabContent from './components/FiatTabContent';
import TipTabContent from './components/TipTabContent';

const tabs = [
  {
    value: 0,
    label: 'Crypto',
  },
  {
    value: 1,
    label: 'Fiat',
  },
  {
    value: 2,
    label: 'Tip',
  },
];

const DepositModal = () => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const tabPanels = [
    {
      value: 0,
      content: <CryptoTabContent handleClose={handleClose} />,
    },
    {
      value: 1,
      content: <FiatTabContent handleClose={handleClose} />,
    },
    {
      value: 2,
      content: <TipTabContent handleClose={handleClose} />,
    },
  ];
  return (
    <>
      <CustomButton buttonType="primary" onClick={handleOpen}>
        Deposit
      </CustomButton>

      <CustomModalDialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
        dialogTitleContent="Deposit"
        customModalDialog="deposit-modal-dialog"
      >
        <DepositModalWrapper className="deposit-modal-wrapper">
          <CustomTabs tabs={tabs} tabPanels={tabPanels} defaultValue={0} useButtonTabs className="parent-tabs" />
        </DepositModalWrapper>
      </CustomModalDialog>
    </>
  );
};

export default DepositModal;
