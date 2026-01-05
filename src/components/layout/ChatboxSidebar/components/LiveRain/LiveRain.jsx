import React, { useState } from 'react';
import { Box, InputAdornment, Typography } from '@mui/material';
import CustomAccordion from '../../../../Common_UI/CustomAccordion/CustomAccordion';
import CustomTabs from '../../../../Common_UI/CustomTabs/CustomTabs';
import CustomButton from '../../../../Common_UI/CustomButton/CustomButton';
import CustomButtonIcon from '../../../../Common_UI/CustomButton/CustomButtonIcon';
import TopRainContributorsTabContent from './sub-components/TopRainContributorsTabContent';
import CustomModalDialog from '../../../../Common_UI/CustomModalDialog/CustomModalDialog';
import CustomTextField from '../../../../Common_UI/CustomTextField/CustomTextField';
import UserIcon from '../../../../../assets/icons/User';
import ClockIcon from '../../../../../assets/icons/Clock';
import PlusIcon from '../../../../../assets/icons/Plus';
import LiveRainWrapper from './style';
import CustomMenuDropdown from '../../../../Common_UI/CustomMenuDropdown/CustomMenuDropdown';

const imgPath = '/assets/images/stock-images/';

const topRainContributorsTabs = [
  { label: '7 Days', value: 0 },
  { label: '30 Days', value: 1 },
  { label: 'Total', value: 2 },
];

const topRainContributorsTabPanels = [
  {
    value: 0,
    content: <TopRainContributorsTabContent />,
  },
  {
    value: 1,
    content: <TopRainContributorsTabContent />,
  },
  {
    value: 2,
    content: <TopRainContributorsTabContent />,
  },
];

const MENU_ITEMS = [
  {
    value: 'usd',
    title: 'USD',
    img: `${imgPath}currency-usd-coin-img.webp`,
  },
  {
    value: 'btc',
    title: 'Bitcoin',
    img: `${imgPath}currency-bitcoin-img.webp`,
  },
  {
    value: 'eth',
    title: 'Ethereum',
    img: `${imgPath}currency-ethereum-img.webp`,
  },
  {
    value: 'sol',
    title: 'Solana',
    img: `${imgPath}currency-solana-img.webp`,
  },
  {
    value: 'usdt',
    title: 'Tether',
    img: `${imgPath}currency-tether-img.webp`,
  },
  {
    value: 'avax',
    title: 'Avalanche',
    img: `${imgPath}currency-avalanche-img.webp`,
  },
  {
    value: 'xrp',
    title: 'XRP',
    img: `${imgPath}currency-xrp-img.webp`,
  },
];

const LiveRain = () => {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [expanded, setExpanded] = useState(false);
  const handleChange = (event, isExpanded) => {
    setExpanded(isExpanded);
  };

  const [selectedItem, setSelectedItem] = useState(MENU_ITEMS[2]);

  return (
    <>
      <LiveRainWrapper className="live-rain-wrapper">
        <Box className="live-rain-card">
          <Box className="live-rain-card-body">
            <Box className="title-text-box">
              <Typography variant="h6" className="title-text">
                Live Rain
              </Typography>

              <Box className="chips-wrap">
                <Box className="chip">
                  <UserIcon />
                  <Typography component="span" className="text">
                    56
                  </Typography>
                </Box>

                <Box className="chip">
                  <ClockIcon />
                  <Typography component="span" className="text">
                    08:01
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Box className="btn-box">
              <CustomButton buttonType="secondary" className="join-btn">
                Join
              </CustomButton>

              <Box className="tip-modal-btn-box">
                <Typography component="span" className="text">
                  $10.00
                </Typography>
                <CustomButtonIcon buttonType="secondary" onClick={handleOpen} className="tip-modal-btn">
                  <PlusIcon />
                </CustomButtonIcon>
              </Box>
            </Box>
          </Box>

          <CustomAccordion
            titleText="Top Rain Contributors"
            expanded={expanded}
            onChange={handleChange}
            accordionContent={
              <CustomTabs
                tabs={topRainContributorsTabs}
                tabPanels={topRainContributorsTabPanels}
                defaultValue={0}
                useButtonTabs
              />
            }
          />
        </Box>
      </LiveRainWrapper>

      <CustomModalDialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="xs"
        dialogTitleContent="Tip the Rain"
        customModalDialog="tip-rain-modal-dialog"
      >
        <Typography variant="body1" className="para-text">
          Boost the rain—every tip adds to the jackpot, shared by 7 lucky users every 30 minutes.
        </Typography>
        <CustomTextField
          inputType="textField"
          id="amount"
          inputLabel="Amount"
          placeholder="$ 0.00"
          helperText="Minimum tip: $1.00"
          // value={value}
          // onChange={(e) => setValue(e.target.value)}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <CustomMenuDropdown
                  buttonContent={selectedItem.title}
                  menuItems={MENU_ITEMS}
                  selectedItem={selectedItem}
                  setSelectedItem={setSelectedItem}
                  onMenuItemClick={(item) => console.log('Selected:', item)}
                  buttonType="quaternary"
                  startIcon={<img src={`${imgPath}currency-ethereum-img.webp`} alt="Token" />}
                />
              </InputAdornment>
            ),
          }}
        />

        <Box className="btn-box">
          <CustomButton buttonType="primary" fullWidth>
            Donate Now
          </CustomButton>
        </Box>
      </CustomModalDialog>
    </>
  );
};

export default LiveRain;
