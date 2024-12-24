import React from 'react';
import { Box, Typography } from "@mui/material/index";
import { VerticalStepperContainer } from './VerticalStepper.style'


const VerticalStepper = ({steps,currentStep, isFinalStep ,setIsFinalStep,setCurrentStep}) => (
        <VerticalStepperContainer>
            <Box className="stepper-container">
                <Box className="steps">
                    {steps.map((step, index) => (
                        <Box
                            key={index}
                            className={`step ${index === currentStep ? 'active' : ''}`}
                            onClick={()=>{ if (isFinalStep) {
                                setCurrentStep(index);
                                setIsFinalStep(prev => !prev);
                              }}}
                        >
                            <Box className="stepper-icon">
                                {step.icon}
                            </Box>
                            <Box>
                                <Typography varient="h2" component="h2">
                                    {step.label}
                                </Typography>
                                <Typography varient="p" component="p">
                                    Get started by entering email and password.
                                </Typography>
                            </Box>
                        </Box>
                    ))}
                </Box>
            </Box>
        </VerticalStepperContainer>
    );

export default VerticalStepper;
