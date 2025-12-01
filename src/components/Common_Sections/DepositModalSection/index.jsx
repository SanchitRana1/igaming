import React from 'react';
import DepositModalWrapper from './style';
import CustomModalDialog from '../../Common_UI/CustomModalDialog/CustomModalDialog';
import CustomTabs from '../../Common_UI/CustomTabs/CustomTabs';
import CryptoTabContent from './components/CryptoTabContent';
import FiatTabContent from './components/FiatTabContent';
import TipTabContent from './components/TipTabContent';

const tabs = [
  { value: 0, label: 'Crypto' },
  { value: 1, label: '$ - Fiat' },
  { value: 2, label: 'Tip' },
];

const DepositModal = ({ open, onClose }) => {
  const tabPanels = [
    { value: 0, content: <CryptoTabContent handleClose={onClose} /> },
    { value: 1, content: <FiatTabContent handleClose={onClose} /> },
    { value: 2, content: <TipTabContent handleClose={onClose} /> },
  ];

  return (
    <CustomModalDialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      dialogTitleContent="Wallets"
      customModalDialog="deposit-modal-dialog"
    >
      <DepositModalWrapper className="deposit-modal-wrapper">
        <CustomTabs tabs={tabs} tabPanels={tabPanels} defaultValue={0} useButtonTabs className="parent-tabs" />
      </DepositModalWrapper>
    </CustomModalDialog>
  );
};

export default DepositModal;
