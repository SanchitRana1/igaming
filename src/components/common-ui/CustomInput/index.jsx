import React from 'react'
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { CustomInputContainer } from './CustomInput.style'


const CustomTextField = ({ maxLength , labeltext,errorMsg, placeholder,name, type,value, onBlur ,id, onChange,variant = "outlined", }) => (
    <CustomInputContainer>
      <Typography variant="lable" component="lable" gutterBottom>
        {labeltext}
      </Typography>
      <TextField
      id={id}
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
  )

export default CustomTextField;
