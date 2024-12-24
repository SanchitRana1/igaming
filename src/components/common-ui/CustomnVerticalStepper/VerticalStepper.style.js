import styled from 'styled-components';

export const VerticalStepperContainer = styled.div` .stepper-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 50px;
}

.stepper-container .steps {
    display: flex;
    flex-direction: column;
    width: 100%;
}

.stepper-container .step {
    position: relative;
    background-color: transparent;
    padding: 0;
    border-radius: 5px;
    font-size: 16px;
    color: var(--white);
    opacity: 0.6;
    display: flex;
    gap: 16px;
    margin: 0 0 52px;
}

.stepper-container .step::before {
    content: "";
    width: 1px;
    height: calc(100% - 4px);
    background-color: var(--primary-200);
    position: absolute;
    top: 52px;
    left: 24px;
}

.stepper-container .step:last-child {
    margin: 0px;
}

.stepper-container .step:last-child::before {
    display: none;
}

.stepper-container .step h2 {
    font-size: 18px;
    font-weight: 700;
    line-height: 23px;
}

.stepper-container .step p {
    font-size: 14px;
    font-weight: 300;
    line-height: 21px;
}

.stepper-container .stepper-icon {
    width: 48px;
    height: 48px;
    flex-shrink: 0;
    padding: 12px;
    border-radius: 10px;
    border: 1px solid rgba(255, 255, 255, 0.5);
    box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.8);
    background-color: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
}

.stepper-container .step.active,
.stepper-container .step.active p {
    color: var(--white);
    opacity: 1;
}

.stepper-container .step.active .stepper-icon {
    background-color: var(--primary-200);
}

.stepper-container .buttons {
    display: flex;
    justify-content: space-between;
    width: 300px;
    margin-top: 20px;
}

.stepper-container button {
    padding: 10px 20px;
    font-size: 14px;
    cursor: pointer;
    border-radius: 5px;
    border: 1px solid #ccc;
}

.stepper-container button:disabled {
    background-color: #ddd;
    cursor: not-allowed;
}

.stepper-container .prev-button {
    background-color: #f44336;
    color: white;
}

.stepper-container .next-button {
    background-color: #4caf50;
    color: white;
}

`;