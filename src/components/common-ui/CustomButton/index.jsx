import Button from '@mui/material/Button';
import React from 'react'
import { CustomButtonContainer } from './CustomButtonContainer.style'

const CustomButton = ({ type = 'button', className = '', disabled = false, onClick, children, variant = 'default-btn' }) => {
  const buttonClass = variant === 'primary-btn' ? 'primary-button' : 'default-btn';
  return (
    <CustomButtonContainer>
      <Button
        type={type}
        className={`${buttonClass} ${className}`}
        disabled={disabled}
        onClick={onClick}
      >
        {children}
      </Button>
    </CustomButtonContainer>
  )
}

export default CustomButton