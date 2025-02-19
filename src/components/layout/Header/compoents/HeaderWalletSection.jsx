import React, { useState } from 'react';
import { Box, IconButton, Modal } from '@mui/material';
import CustomMenuDropdown from '@component/Common_UI/CustomMenuDropdown/CustomMenuDropdown';
import CustomButton from '@component/Common_UI/CustomButton/CustomButton';
import currencyIcon from '@stock-images/currency-icon.webp';
import brandLogoImg from '@stock-images/brand-logo.webp';
import CloseIcon from '@mui/icons-material/Close';
import { walletMenuList } from '../constant';
import TransactionsSection from '../../../../pages/Transactions';

const HeaderWalletSection = () => {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <div className="header-wallet-wrap">
      <div className="wallet-dropdown-box">
        <CustomMenuDropdown
          buttonMode="customButton"
          buttonType="tertiary"
          startIcon={<img src={currencyIcon} alt="Icon" />}
          buttonContent="$0.00"
          menuItems={walletMenuList()}
          transformOrigin={{ horizontal: 'center', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'center', vertical: 'bottom' }}
        />
      </div>

      <CustomButton buttonType="primary" onClick={handleOpen}>
        Wallet
      </CustomButton>

      <Modal open={open} onClose={handleClose}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '624px',
            bgcolor: '#021B44',
            boxShadow: 24,
            borderRadius: 4,
            pb: 2,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              bgcolor: '#1D3762',
              borderRadius: '14px 14px 0 0',
              p: '5px 15px',
              mb: 1,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <img src={brandLogoImg} alt="Logo" width={80} height={25} />
            </Box>

            <IconButton onClick={handleClose} sx={{ color: 'white' }}>
              <CloseIcon />
            </IconButton>
          </Box>
          <TransactionsSection />
        </Box>
      </Modal>
    </div>
  );
};

export default HeaderWalletSection;
