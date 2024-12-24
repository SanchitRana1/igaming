import React from 'react'
import { CustomSelectContainer } from './CustomSelectContainer.style'
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography'
import { InputLabel } from '../../../../node_modules/@mui/material/index';

const CustomSelect = ({ label, }) => {
    const [age, setAge] = React.useState('');
    const handleChange = (event) => {
        setAge(event.target.value);
    };

    return (
        <CustomSelectContainer>
            <InputLabel variant="label" id="demo-simple-select-label">Country</InputLabel>
            <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={age}
                sx={{ width: '100%' }}
                onChange={handleChange}
            >
                <MenuItem value={10}>India</MenuItem>
                <MenuItem value={20}>Srilanka</MenuItem>
                <MenuItem value={30}>Nepal</MenuItem>
            </Select>
        </CustomSelectContainer>
    )
}

export default CustomSelect