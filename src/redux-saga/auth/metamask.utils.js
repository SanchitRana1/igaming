/* eslint-disable consistent-return */
/* eslint-disable prefer-destructuring */
import { isMobile } from 'react-device-detect';

import { metamaskLoginService, verifyMetamaskSignatureService } from '../../network/services/metamask.service';
import { translateLanguage } from '../../translation';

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
          const serviceResponse = await metamaskLoginService({
            publicAddress: accounts[0],
          });
          const { nonce, userId } = serviceResponse;
          const message = `${translateLanguage('signingOneTimeNonce')}: ${nonce}`;
          const signature = await this.signMessage(message, nonce, accounts[0]);
          const result = await verifyMetamaskSignatureService({
            publicAddress: accounts[0],
            signature,
            userId,
          });
          return result;
        }
      } catch (error) {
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
