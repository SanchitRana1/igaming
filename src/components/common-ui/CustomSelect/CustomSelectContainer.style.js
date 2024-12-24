import styled from 'styled-components';

export const CustomSelectContainer=styled.div` .MuiSelect-select {
    padding: 10px 32px 10px 12px !important;
}

.MuiOutlinedInput-notchedOutline {
    transition: all 0.3s ease;
}

.MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline,
.MuiOutlinedInput-root.Mui-focused:focus .MuiOutlinedInput-notchedOutline {
    border-width: 1px !important;
    border-color: transparent;
}


.MuiOutlinedInput-root.Mui-focused:hover .MuiOutlinedInput-notchedOutline,
.MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline {
    border-color: var(--yellow-100) !important;
}

`;