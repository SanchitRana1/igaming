/* eslint-disable no-unused-vars */
import React from 'react';
import {
  Box,
  // Checkbox,
  // IconButton,
  List,
  // ListItem,
  // ListItemIcon,
  // ListItemText,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { MetaMaskUIProvider } from '@metamask/sdk-react-ui';
import { ProfileWrapper } from '../../style';
import { LinkedAccountsWrapper } from '../style';
// import {
//   CustomSkewMainButton,
//   CustomSkewMainDarkButton,
// } from '../../../../components/common-ui/CustomButtons/CustomButton';
// import { ConnectIcon, DisconnectIcon, TwitterXIcon } from '../../../../assets/icons';
import MetaMaskAccount from './MetaMaskAccount';

const LinkedAccounts = () => {
  const isDesktop = useMediaQuery((theme) => theme.breakpoints.up('sm'));

  return (
    <ProfileWrapper>
      <LinkedAccountsWrapper>
        <Box className="heading-box">
          <Typography variant="h5" className="heading-text">
            Linked Accounts
          </Typography>
        </Box>

        <Box className="form-box">
          <List>
            <MetaMaskUIProvider
              sdkOptions={{
                dappMetadata: { name: 'Your Dapp', url: window.location.href },
              }}
            >
              <MetaMaskAccount />
            </MetaMaskUIProvider>
            {/* <ListItem
              secondaryAction={
                isDesktop ? (
                  <Checkbox
                    icon={<CustomSkewMainDarkButton>Connect</CustomSkewMainDarkButton>}
                    checkedIcon={<CustomSkewMainButton>Disconnect</CustomSkewMainButton>}
                    defaultChecked
                  />
                ) : (
                  <Checkbox
                    className="linked-btn"
                    icon={
                      <IconButton>
                        <DisconnectIcon />
                      </IconButton>
                    }
                    checkedIcon={
                      <IconButton>
                        <ConnectIcon />
                      </IconButton>
                    }
                    defaultChecked
                  />
                )
              }
            >
              <ListItemIcon>
                <img src="/assets/images/stock-images/steam-logo.svg" alt="Steam Icon" />
              </ListItemIcon>
              <ListItemText primary="@thunderbird333" />
            </ListItem> */}

            {/* <ListItem
              secondaryAction={
                isDesktop ? (
                  <Checkbox
                    icon={<CustomSkewMainDarkButton>Connect</CustomSkewMainDarkButton>}
                    checkedIcon={<CustomSkewMainButton>Disconnect</CustomSkewMainButton>}
                  />
                ) : (
                  <Checkbox
                    className="linked-btn"
                    icon={
                      <IconButton>
                        <DisconnectIcon />
                      </IconButton>
                    }
                    checkedIcon={
                      <IconButton>
                        <ConnectIcon />
                      </IconButton>
                    }
                  />
                )
              }
            >
              <ListItemIcon>
                <TwitterXIcon />
              </ListItemIcon>
              <ListItemText primary="Twitter Username" />
            </ListItem> */}
          </List>
        </Box>
      </LinkedAccountsWrapper>
    </ProfileWrapper>
  );
};

export default LinkedAccounts;
