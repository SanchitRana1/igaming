import React from 'react';
import useIosInstallPrompt from './useIosInstallPrompt';
import ShareIcon from '../../assets/icons/Share';
import CloseXIcon from '../../assets/icons/Close-X';
// import useWebInstallPrompt from './useWebInstallPrompt'

const PwaInstallPrompt = () => {
  const [iosInstallPrompt, handleIOSInstallDeclined] = useIosInstallPrompt();
  // const [webInstallPrompt, handleWebInstallDeclined, handleWebInstallAccepted] = useWebInstallPrompt()

  // if (!iosInstallPrompt && !webInstallPrompt) {
  //   return null
  // }
  //
  if (!iosInstallPrompt) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-2 relative m-2">
        {iosInstallPrompt && (
          <div className="flex mt-2 justify-between">
            <div className="flex items-start justify-center text-black">
              {/* <InfoBlueIcon className='mx-1 mt-1' /> */}
            </div>
            <div>
              <div className="text-sm">Install this web app on your phone for a better experience.</div>
              <div className="flex items-center text-sm">
                Tap
                <span>
                  <ShareIcon className="mx-1" />
                </span>{' '}
                button below to &quot;Add to Home Screen&quot;
              </div>
            </div>
            <div className="flex justify-center w-3 h-3">
              <CloseXIcon onClick={handleIOSInstallDeclined} />
            </div>
          </div>
        )}
        {/* {webInstallPrompt && (
          <div className='mt-2'>
            <h2>Install Spinpals</h2>
            <div className='flex items-center justify-between'>
              <button
                onClick={handleWebInstallAccepted}
                className='px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none'
              >
                Install
              </button>
              <button
                onClick={handleWebInstallDeclined}
                className='px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 focus:outline-none'
              >
                Close
              </button>
            </div>
          </div>
        )} */}
      </div>
    </div>
  );
};

export default PwaInstallPrompt;
