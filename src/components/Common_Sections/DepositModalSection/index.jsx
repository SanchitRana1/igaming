import React from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Box } from '@mui/material';
import DepositModalWrapper from './style';
import CustomModalDialog from '../../Common_UI/CustomModalDialog/CustomModalDialog';
import CustomTabs from '../../Common_UI/CustomTabs/CustomTabs';
import CryptoTabContent from './components/CryptoTabContent';
// import FiatTabContent from './components/FiatTabContent';
import TipTabContent from './components/TipTabContent';
import TabDisabled from './components/TabDisabled';
import comingSoon from '../../../../public/assets/images/stock-images/coming-soon.webp';

const DepositModal = ({ open, onClose, claimingWelcomeBonus }) => {
  const { userData } = useSelector((state) => state?.profile);
  const { t } = useTranslation();

  const tabs = [
    { value: 0, label: t('crypto') },
    { value: 1, label: t('fiat') },
    { value: 2, label: t('tip') },
  ];
  const tabPanels = [
    {
      value: 0,
      content:
        userData && userData?.playerAccountRestrictionData?.payment?.crypto ? (
          <TabDisabled />
        ) : (
          <CryptoTabContent
            handleClose={onClose}
            restrictions={userData?.playerAccountRestrictionData}
            claimingWelcomeBonus={claimingWelcomeBonus}
          />
        ),
    },
    {
      value: 1,
      content:
        userData && userData?.playerAccountRestrictionData?.payment?.fiat ? (
          <TabDisabled />
        ) : (
          <Box display="flex" alignItems="center" justifyContent="center">
            <img src={comingSoon} alt="coming-soon" />
          </Box>
          // <FiatTabContent handleClose={onClose} restrictions={userData?.playerAccountRestrictionData} />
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
