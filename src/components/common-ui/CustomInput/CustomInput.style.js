import styled from 'styled-components';

export const CustomInputContainer=styled.div` .MuiOutlinedInput-input {}

input {
	background-color: transparent !important;
	color: var(--white) !important;
	height: 32px;
	padding: 10px 12px;
	font-size: 16px;
	line-height: 1.5;
	font-weight: 400;
	color: var(--gray-100);
	border-radius: 0px !important;
}

.MuiOutlinedInput-root {
	border-radius: 8px !important;
	border-color: var(--input-border) !important;
	width: 100%;
	background-color: var(--primary-100) !important;
	border-radius: 8px !important;
	transition: all 0.3s ease;
	-webkit-appearance: none !important;
}

.MuiOutlinedInput-root:focus {
	background-color: var(--primary-100) !important;
	border-color: var(--yellow-100) !important;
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

.MuiOutlinedInput-input:-webkit-autofill {
	background-color: var(--primary-100) !important;
	-webkit-box-shadow: 0 0 0px 1000px var(--primary-100) inset !important;
	box-shadow: 0 0 0px 1000px var(--primary-100) inset !important;
}

.errors-msg {
	color: var(--danger-100);
	margin: 8px 0 0;
}


`;