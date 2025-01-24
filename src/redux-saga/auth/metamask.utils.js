/* eslint-disable consistent-return */
/* eslint-disable prefer-destructuring */
import { isMobile } from 'react-device-detect';

import { metamaskLoginService, verifyMetamaskSignatureService } from '../../network/services/metamask.service';

export default class Metamask {
  static isMetamaskAvailable(ethereum) {
    if (!ethereum && !ethereum.isMetaMask) {
      setTimeout(() => {
        window.open('https://metamask.io/', '_blank');
      }, 2000);
      return false;
    }
    return true;
  }

  static async signMessage(message, nonce, account) {
    const { ethereum } = window;
    const params = [message, account, nonce];
    return ethereum.request({
      method: 'personal_sign',
      params,
    });
  }

  static async connectMetamaskMobile() {
    const metamaskAppDeepLink = 'https://metamask.app.link/dapp/www.superbet-demo.tk';
    window.open(metamaskAppDeepLink);
  }

  static async requestAccount() {
    const { ethereum } = window;
    if (this.isMetamaskAvailable(ethereum)) {
      try {
        const accounts = await ethereum.request({
          method: 'eth_requestAccounts',
        });
        if (accounts?.length > 0) {
          const {
            data: { nonce, userId },
          } = await metamaskLoginService({
            publicAddress: accounts[0],
          });
          // console.log("Public Address -> ", accounts[0]);
          const message = `I am signing my one-time nonce: ${nonce}`;
          const signature = await this.signMessage(message, nonce, accounts[0]);
          // console.log("Signature metamask -> ", signature);
          const { data } = await verifyMetamaskSignatureService({
            publicAddress: accounts[0],
            signature,
            userId,
          });
          data.walletAddress = accounts[0];
          return { data };
        }
      } catch (error) {
        // console.log("Metamask Error -> L53",error);
        return {
          error,
        };
      }
    } else {
      if (isMobile) {
        this.connectMetamaskMobile();
        return { data: 'REDIRECTED_TO_MOBILE_APP' };
      }
      return {
        error: Error('Please install the metamask extension'),
      };
    }
  }

  static async connectToMetamask(userId) {
    const { ethereum } = window;
    if (this.isMetamaskAvailable(ethereum)) {
      try {
        const accounts = await ethereum.request({
          method: 'eth_requestAccounts',
        });
        if (accounts?.length > 0) {
          const {
            data: { nonce },
          } = await metamaskLoginService({
            publicAddress: accounts[0],
            userId,
          });
          // console.log("Public Address -> ", accounts[0]);
          const message = `I am signing my one-time nonce: ${nonce}`;
          const signature = await this.signMessage(message, nonce, accounts[0]);
          // console.log("Signature metamask -> ", signature);
          const { data, error } = await verifyMetamaskSignatureService({
            publicAddress: accounts[0],
            signature,
            userId,
          });
          if (data) {
            data.walletAddress = accounts[0];
            return { data };
          }
          if (error) {
            return { error };
          }
        }
      } catch (error) {
        // console.log("Metamask Error -> L53", error);
        return {
          error,
        };
      }
    } else {
      if (isMobile) {
        this.connectMetamaskMobile();
        return { data: 'REDIRECTED_TO_MOBILE_APP' };
      }
      return {
        error: Error('Please install the metamask extension'),
      };
    }
  }

  static async disconnectWallet() {
    const { ethereum } = window;
    if (ethereum) {
      await ethereum.request({
        method: 'wallet_revokePermissions',
        params: [
          {
            eth_accounts: {},
          },
        ],
      });
    }
  }
}
