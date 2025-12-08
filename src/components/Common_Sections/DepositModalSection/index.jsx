import React from 'react';
import { useSelector } from 'react-redux';
import DepositModalWrapper from './style';
import CustomModalDialog from '../../Common_UI/CustomModalDialog/CustomModalDialog';
import CustomTabs from '../../Common_UI/CustomTabs/CustomTabs';
import CryptoTabContent from './components/CryptoTabContent';
import FiatTabContent from './components/FiatTabContent';
import TipTabContent from './components/TipTabContent';
import TabDisabled from './components/TabDisabled';

const tabs = [
  { value: 0, label: 'Crypto' },
  { value: 1, label: '$ - Fiat' },
  { value: 2, label: 'Tip' },
];

const DepositModal = ({ open, onClose }) => {
  const { userData } = useSelector((state) => state?.profile);
  const tabPanels = [
    {
      value: 0,
      content:
        userData && userData?.playerAccountRestrictionData?.payment?.crypto ? (
          <TabDisabled />
        ) : (
          <CryptoTabContent handleClose={onClose} restrictions={userData?.playerAccountRestrictionData} />
        ),
    },
    {
      value: 1,
      content:
        userData && userData?.playerAccountRestrictionData?.payment?.fiat ? (
          <TabDisabled />
        ) : (
          <FiatTabContent handleClose={onClose} restrictions={userData?.playerAccountRestrictionData} />
        ),
    },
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
