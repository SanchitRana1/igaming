import styled from 'styled-components';

export const CustomButtonContainer=styled.div` .primary-button,
.default-btn,
.custom-button {
    padding: 11.5px 20px;
    font-size: 16px;
    font-weight: 700;
    line-height: 20px;
    font-family: "Nunito Sans";
    background: var(--primary-light);
    border: 1px solid var(--primary-light);
    color: var(--gray-100);
    border-radius: 4px;
    text-transform: none;
    box-shadow: none;
}

.primary-button,
.primary-button:hover {
    text-transform: none;
    color: var(--primary-100);
    background: linear-gradient(84deg, #FFC66B 0%, #D18000 143.92%);
    box-shadow: none;
    border: 0;
}

.MuiButtonBase-root.MuiButton-root.Mui-disabled,
button[disabled],
.Mui-disabled {
    color: var(--gray-100);
    background: #2E4457;
    border: 1px solid var(--primary-light);
}

button[disabled].primary-button,
.MuiButtonBase-root.MuiButton-root.Mui-disabled.primary-button {
    color: var(--gray-100);
    background: #2E4457;
    border: 1px solid var(--primary-light);
}


`;