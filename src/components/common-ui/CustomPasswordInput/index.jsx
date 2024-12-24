import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import ShowPwdIcon from 'components/ui-kit/Icons/iconComponents/ShowPwdIcon';
import { CustomPasswordContainer } from './CustomPasswordContainer.style';
import HidePwdIcon from 'components/ui-kit/Icons/iconComponents/HidePwdIcon';

const CustomPasswordInput = ({ maxLength, name, indicateText, labeltext, value, onChange, errorMsg, onBlur, placeholder, id, }) => {
    const [showPassword, setShowPassword] = useState(false);
    const handleClickShowPassword = () => setShowPassword(!showPassword);

    return (
        <CustomPasswordContainer>
            <Typography variant="lable" component="lable" gutterBottom>
                {labeltext}
            </Typography>

            <TextField
                name={name}
                id={id}
                variant="outlined"
                value={value}
                onBlur={onBlur}
                fullWidth
                onChange={onChange}
                placeholder={placeholder}
                errorMsg={errorMsg}
                indicateText={indicateText}
                type={showPassword ? "text" : "password"}
                InputProps={{
                    maxLength,
                    endAdornment: (
                        <InputAdornment position="end">
                            <IconButton
                                aria-label="toggle password visibility"
                                onClick={handleClickShowPassword}
                                edge="end"
                                className={showPassword ? "rotate-icon" : ""}
                            >
                                {showPassword ? < ShowPwdIcon /> : < HidePwdIcon />}
                            </IconButton>
                        </InputAdornment>
                    ),
                }}
            />
        </CustomPasswordContainer>
    );
};

export default CustomPasswordInput;
