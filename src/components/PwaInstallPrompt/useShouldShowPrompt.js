import { useState } from 'react';
import moment from 'moment';

// Retrieve the last time the install prompt was seen
const getInstallPromptLastSeenAt = (promptName) => localStorage.getItem(promptName);

// Set today's date as the last time the install prompt was seen
const setInstallPromptSeenToday = (promptName) => {
  const today = moment().toISOString();
  localStorage.setItem(promptName, today);
};

// Check if the user should be prompted to install
const getUserShouldBePromptedToInstall = (promptName, daysToWaitBeforePromptingAgain) => {
  const lastPrompt = moment(getInstallPromptLastSeenAt(promptName));
  const daysSinceLastPrompt = moment().diff(lastPrompt, 'days');
  // eslint-disable-next-line no-restricted-globals
  return isNaN(daysSinceLastPrompt) || daysSinceLastPrompt > daysToWaitBeforePromptingAgain;
};

// Custom hook to determine if the install prompt should be shown
const useShouldShowPrompt = (promptName, daysToWaitBeforePromptingAgain = 7) => {
  const [userShouldBePromptedToInstall, setUserShouldBePromptedToInstall] = useState(
    getUserShouldBePromptedToInstall(promptName, daysToWaitBeforePromptingAgain)
  );

  const handleUserSeeingInstallPrompt = () => {
    setUserShouldBePromptedToInstall(false);
    setInstallPromptSeenToday(promptName);
  };

  return [userShouldBePromptedToInstall, handleUserSeeingInstallPrompt];
};

export default useShouldShowPrompt;
