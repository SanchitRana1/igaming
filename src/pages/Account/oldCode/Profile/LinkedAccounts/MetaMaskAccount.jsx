/* eslint-disable computed-property-spacing */
/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-no-useless-fragment */
/* eslint-disable array-bracket-spacing */
/* eslint-disable react/button-has-type */
import { useSDK } from '@metamask/sdk-react-ui';
import { Checkbox, IconButton, ListItem, ListItemIcon, ListItemText, useMediaQuery } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  CustomSkewMainButton,
  CustomSkewMainDarkButton,
} from '../../../../components/common-ui/CustomButtons/CustomButton';
import { ConnectIcon, DisconnectIcon } from '../../../../assets/icons';
import { deleteUserMetaMaskIDStart, saveUserMetaMaskIDStart } from '../../../../redux-saga/user/user.redux';
import notify from '../../../../helpers/notify.helpers';

const MetaMaskAccount = () => {
  const dispatch = useDispatch();
  const isDesktop = useMediaQuery((theme) => theme.breakpoints.up('sm'));
  const { userData, deleteMetaMaskIDSuccess, deleteMetaMaskIDLoading, saveMetaMaskIDLoading } = useSelector(
    (state) => state.user
  );
  const [account, setAccount] = useState('');
  const [checked, setChecked] = useState(!!userData?.metamaskToken);
  const { sdk, connected, connecting, provider, chainId } = useSDK();

  const connect = async () => {
    try {
      const accounts = await sdk?.connect();
      setAccount(accounts?.[0]);
      setChecked(true);
    } catch (err) {
      notify('ERROR', 'failed to connect to metamask');
    }
  };

  useEffect(() => {
    if (account) {
      dispatch(saveUserMetaMaskIDStart({ isMetaMask: true, token: account }));
    }
  }, [account, dispatch]);

  useEffect(() => {
    if (deleteMetaMaskIDSuccess) {
      setChecked(false);
    }
  }, [deleteMetaMaskIDSuccess]);

  const disconnect = () => {
    dispatch(deleteUserMetaMaskIDStart());
  };

  return (
    <ListItem
      secondaryAction={
        isDesktop ? (
          <Checkbox
            checked={checked}
            disabled={saveMetaMaskIDLoading || deleteMetaMaskIDLoading}
            onChange={checked ? disconnect : connect}
            checkedIcon={<CustomSkewMainButton>Disconnect</CustomSkewMainButton>}
            icon={<CustomSkewMainDarkButton>Connect</CustomSkewMainDarkButton>}
            // defaultChecked={userData?.metamaskToken}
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
            disabled={saveMetaMaskIDLoading || deleteMetaMaskIDLoading}
            checked={checked}
            onChange={checked ? disconnect : connect}
          />
        )
      }
    >
      <ListItemIcon>
        <img src="/assets/images/stock-images/metamask-img.png" alt="Steam Icon" />
      </ListItemIcon>
      <ListItemText primary="Metamask" />
    </ListItem>
  );
};

export default MetaMaskAccount;
