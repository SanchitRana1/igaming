import { useState } from 'react';

const useStepHook = () => {
  const [step, setStep] = useState(1);
  const handleNext = () => {
    if (step < 2) setStep(step + 1);
  };
  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };
  return {
    step,
    handleNext,
    handleBack,
  };
};

export default useStepHook;
