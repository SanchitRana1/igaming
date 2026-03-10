/* eslint-disable consistent-return */
/* eslint-disable prefer-destructuring */
import { isMobile } from 'react-device-detect';

import { metamaskLoginService, verifyMetamaskSignatureService } from '../../network/services/metamask.service';
import { translateLanguage } from '../../translation';

export default class Metamask {
  static getMetaMaskProvider() {
    const { ethereum } = window;
    if (!ethereum) return null;
    if (ethereum.providers) {
      // If multiple providers exist, choose MetaMask
      return ethereum.providers.find((provider) => provider.isMetaMask) || null;
    }
    // If only one provider exists, check if it's MetaMask
    if (ethereum.isMetaMask) return ethereum;
    return null; // MetaMask not found
  }

  static async signMessage(message, nonce, account) {
    const ethereum = this.getMetaMaskProvider();
    if (!ethereum) throw new Error('MetaMask is not available.');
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

  static async requestAccount(payload = {}) {
    const ethereum = this.getMetaMaskProvider();
    const { referralCode } = payload;

    if (!ethereum) {
      if (isMobile) {
        this.connectMetamaskMobile();
        return { data: 'REDIRECTED_TO_MOBILE_APP' };
      }
      if (!ethereum || !ethereum?.isMetaMask) {
        setTimeout(() => {
          window.open('https://metamask.io/', '_blank');
        }, 2000);
        return false;
      }
      throw new Error('Please install the MetaMask extension');
    }

    try {
      const accounts = await ethereum.request({ method: 'eth_requestAccounts' });

      if (accounts?.length > 0) {
        const serviceResponse = await metamaskLoginService({
          publicAddress: accounts[0],
          referralCode: referralCode || '',
        });
        const { nonce, userId } = serviceResponse;
        const message = `${translateLanguage('signingOneTimeNonce')}: ${nonce}`;
        const signature = await this.signMessage(message, nonce, accounts[0]);
        return await verifyMetamaskSignatureService({
          publicAddress: accounts[0],
          signature,
          userId,
          referralCode: referralCode || '',
        });
      }
    } catch (error) {
      throw new Error(error.message);
    }
  }

  static async disconnectWallet() {
    const ethereum = this.getMetaMaskProvider();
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
