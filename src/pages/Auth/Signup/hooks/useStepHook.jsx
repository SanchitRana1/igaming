import { useState } from 'react';

const useStepHook = () => {
  const totalSteps = [1, 2]; // Define steps dynamically if needed
  const [step, setStep] = useState(1);

  const handleNext = () => setStep((prev) => Math.min(prev + 1, totalSteps.length));
  const handleBack = () => setStep((prev) => Math.max(prev - 1, 1));

  return { step, handleNext, handleBack, totalSteps };
};

export default useStepHook;
