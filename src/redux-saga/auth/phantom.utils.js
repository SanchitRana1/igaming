/* eslint-disable consistent-return */
/* eslint-disable prefer-destructuring */

import bs58 from 'bs58';
import { phantomLoginService, verifyPhantomSignatureService } from '../../network/services/phantom.service';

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

  static async connectToPhantom() {
    const { phantom } = window;
    if (this.isPhantomAvailable(phantom)) {
      try {
        const provider = phantom?.solana;
        const resp = await provider.connect();
        const address = resp.publicKey;
        if (address) {
          const { data: userData, error: userError } = await phantomLoginService({
            publicAddress: address.toString(),
          });
          if (userError) {
            return { error: userError };
          }
          // console.log("Public Address -> ", accounts[0]);
          const message = `I am signing my one-time nonce: ${userData.phantomNonce}`;
          const { signature } = await this.getSignature(message);
          // console.log(signature, 'signature')
          // console.log(publicKey.toString(), 'signature')
          // console.log(address, 'signature')
          const { data, error } = await verifyPhantomSignatureService({
            publicAddress: address.toBase58(),
            userId: userData.userId,
            signature: bs58.encode(signature),
          });
          if (error) {
            return { error: userError };
          }
          data.walletAddress = address.toString();
          return { data };
        }
      } catch (error) {
        // console.log('phantom Error', error);
        return {
          error,
        };
      }
    } else {
      // if (isMobile) {
      //   this.connectMetamaskMobile();
      //   return { data: "REDIRECTED_TO_MOBILE_APP" };
      // }
      return {
        error: Error('Please install the phantom extension'),
      };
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
