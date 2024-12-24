import * as React from 'react';
import { TextareaAutosize as BaseTextareaAutosize } from '@mui/base/TextareaAutosize';
import { styled } from '@mui/system';
import { CustomInputContainer } from './CustomInput.style';

export default function CustomTextarea({ maxRows, minRows, maxLength, labeltext, errorMsg, placeholder, name, type, value, onBlur, onChange, variant = "outlined", }) {


  const Textarea = styled(BaseTextareaAutosize)(
    ({ theme }) => `
	padding: 10px 12px;
	font-size: 16px;
	line-height: 1.5;
	font-weight: 400;
	color: var(--gray-100);
    padding: 8px 12px;
	border-radius: 8px !important;
	border-color: var(--input-border) !important;
	width: 100%;
	background-color: var(--primary-100) !important;
	border-radius: 8px !important;
	transition: all 0.3s ease;
	-webkit-appearance: none !important;

    &:hover {
  	background-color: var(--primary-100) !important;
	border-color: var(--yellow-100) !important;
    }

    &:focus {
   	background-color: var(--primary-100) !important;
	border-color: var(--yellow-100) !important;
    }
&::placeholder {
      color: var(--gray-100); 
      opacity:1;
    }

    /* firefox */
    &:focus-visible {
      outline: 0;
    }
  `,
  );

  return (
    <CustomInputContainer>
      <Textarea
        aria-label="maximum height"
        maxRows={maxRows}
        minRows={minRows}
        labeltext={labeltext}
        type={type}
        placeholder={placeholder}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        inputProps={{ maxLength }}
        variant={variant || "outlined"}
        fullWidth
        error={errorMsg}
      />

    </CustomInputContainer>
  );
}
