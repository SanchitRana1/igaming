/* eslint-disable consistent-return */
/* eslint-disable prefer-destructuring */

import bs58 from 'bs58';
import { phantomLoginService, verifyPhantomSignatureService } from '../../network/services/phantom.service';
import { translateLanguage } from '../../translation';

export default class Phantom {
  static isPhantomAvailable(phantom) {
    if (!phantom || !phantom?.solana?.isPhantom) {
      setTimeout(() => {
        window.open('https://phantom.app/', '_blank');
      }, 2000);
      return false;
    }
    return true;
  }

  static async getSignature(message) {
    const { phantom } = window;
    const provider = phantom?.solana;
    const encodedMessage = new TextEncoder().encode(message);
    const data = await provider.signMessage(encodedMessage, 'utf8');
    return data;
  }

  static async connectToPhantom(payload = {}) {
    const { phantom } = window;
    const { referralCode } = payload;
    if (this.isPhantomAvailable(phantom)) {
      try {
        const provider = phantom?.solana;
        const resp = await provider.connect();
        const address = resp.publicKey;
        if (address) {
          const serviceResponse = await phantomLoginService({
            publicAddress: address.toString(),
            referralCode: referralCode || '',
          });
          const { phantomNonce, userId } = serviceResponse;
          const message = `${translateLanguage('signingOneTimeNonce')}: ${phantomNonce}`;
          const { signature } = await this.getSignature(message);
          const result = await verifyPhantomSignatureService({
            publicAddress: address.toBase58(),
            userId,
            signature: bs58.encode(signature),
            referralCode: referralCode || '',
          });

          return result;
        }
      } catch (error) {
        // console.log('phantom Error', error);
        throw new Error(error.message);
      }
    } else {
      // if (isMobile) {
      //   this.connectMetamaskMobile();
      //   return { data: "REDIRECTED_TO_MOBILE_APP" };
      // }
      throw new Error('Please install the phantom extension');
    }
  }

  static async disconnectWallet() {
    const { phantom } = window;
    if (phantom || phantom?.solana?.isPhantom) {
      const provider = phantom?.solana;
      await provider.disconnect();
    }
  }
}
