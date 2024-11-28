import styled from "styled-components";

export const AccountContainer = styled.div`
  border-radius: 15px;
  min-height: 118px;
  width: 100%;
  // margin-top: 15px;
  background: var(--profileCard);
  height: 100%;
  padding: 30px 55px;
  .profile-titlehead {
    color: #f7616a;
    font-size: 35px;
    font-weight: 600;
    text-transform: capitalize;
    padding: 30px 0px 0px 0px;
    display: flex;
    align-items: center;
  }
  .tableContainer {
    .MuiPaper-root {
      box-shadow: none;
    }
    table thead tr th {
      color: #25262b;
      background: #bcc3db;
      border-bottom: 0;
    }
    table tbody tr {
      background-color: #0d2867;
    }
  }
  .btnSecondary {
    color: #fff;
    width: 95%;
    height: 45px;
    padding: 6px 20px;
    font-size: 14px;
    background: #f7616a;
    margin-top: 25px;
    font-weight: 600;
    border-radius: 50px;
    text-transform: capitalize;
    &:hover {
      color: #fff;
      background: linear-gradient(
        90deg,
        #c7575e 0%,
        #f7616a 0%,
        #bc3840 0.01%,
        #f7616a 97.5%
      );
    }
  }
  &.profileContainer {
    .profile-wrap {
    }
  }
  &.limit-accountwrap {
    .text-danger {
      color: red;
    }
    .wager-wrap {
      .wager-wrap-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .btn-container {
        margin-bottom: 10px;
        .Mui-disabled {
          border: 1px solid rgb(163 161 161 / 82%);
          pointer-events: all;
          cursor: not-allowed;
        }
      }
    }
    .wager-wrap-card {
      border: 1px solid #eee;
      padding: 25px;
      // .wager-wrap {
      //     border-bottom: 3px solid #bdbedc;

      // }
      .card {
        margin-top: 25px;
      }
      .time-period-card {
        margin-top: 25px;
      }
      .time-period-inner {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .btn-days {
        background: linear-gradient(
          180deg,
          rgba(182, 184, 244, 0.5) 0%,
          rgba(182, 184, 244, 0.48) 100%
        );
        border: none;
        width: calc(100% / 3 - 16px);
        margin-bottom: 10px;
        margin-right: 10px;
        margin-top: 10px;
      }
      .btn-days.active {
        background: linear-gradient(
          180deg,
          #b6b8f4 0%,
          rgba(182, 184, 244, 0.48) 100%
        );
        border: none;
        box-shadow: inherit !important;
        background-color: inherit !important;
        border-color: transparent !important;
      }
    }
    .form-limit {
      margin-top: 25px;
      margin-bottom: 25px;

      .form-group {
        display: flex;
        flex-direction: column;
        width: 50%;
        margin-top: 20px;
        label {
          color: white;
          font-size: 15px;
          margin-bottom: 10px;
        }
      }
    }
    .input-container {
      min-width: 200px;
      max-width: 200px;
      width: auto;
      position: relative;
      display: flex;
      -ms-flex-align: stretch;
      align-items: center;
      .input-group-text {
        border: 0;
        display: flex;
        -ms-flex-align: center;
        align-items: center;
        padding: 0.375rem 0.75rem;
        margin-bottom: 0;
        font-size: 1rem;
        font-weight: 400;
        line-height: 1.5;
        color: #495057;
        text-align: center;
        white-space: nowrap;
        background-color: #e9ecef;
        border-radius: 0.25rem;
      }
      .form-control {
        height: 36px;
      }
    }
  }

  &.account-transcationwrap {
    .sportsItemInput {
      width: 150px;
      margin-top: 25px;
      // display: flex;
      // justify-content: center;
    }
    .MuiFormControl-root {
      color: #25262b;
      border-radius: 10px;
      background-color: #fff;
    }
    .MuiOutlinedInput-root {
      color: #25262b;
      /* height: 40px; */
      padding: 5px 10px;
      font-size: 14px;
      /* line-height: 40px; */
      border-radius: 10px;
      background-color: #fff;
    }
    .MuiInputBase-formControl {
      height: 40px;
    }
    .transcation-filter {
      position: relative;
      margin-bottom: 20px;
      margin-right: 20px;
    }
    .trans-btn {
      height: 40px;
      // margin-top: 33px;
    }
  }
  &.verification-wrap {
    .verification-head-wrap {
      display: flex;
      justify-content: space-between;
      padding-left: 25px;
      padding-right: 25px;
      border: 2px solid #929292;
      border-radius: 25px;
      margin-left: 55px;
      margin-right: 55px;
      padding-bottom: 15px;
      flex-direction: column;
      align-items: center;
    }
    .verificationtabs-container {
      margin-left: 50px;
      .css-1sgebgz-MuiButtonBase-root-MuiTab-root.Mui-selected {
        color: #ffffff;
      }
      .verification-link {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        height: 64px;
        padding-left: 10px;
        background: #ba2b61fa;
        border-radius: 25px;
        margin-bottom: 10px;
        padding: 20px;
      }
      .kyc-status-icon {
        background: white;
        border-radius: 25px;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 35px;
        height: 35px;
        margin-left: 5px;
        margin-right: 10px;
        img {
          width: 70%;
        }
      }
    }
    .verification-form {
      display: flex;
      align-items: center;
      padding-bottom: 50px;
    }
    .verify-left-div {
      position: relative;
    }
    .verification-img-previewname {
      position: absolute;
      display: flex;
      align-items: center;
      font-size: 18px;
      margin-top: 10px;
      font-weight: 800;
      button {
        width: 70px;
        height: 50px;
        // display: flex;
        // align-items: center;
        // justify-content: center;
        svg {
          width: 25px;
          height: 25px;
        }
      }
    }
    .upload-verify-btn {
      margin-left: 10px;
      font-weight: bold;
      padding: 4px 20px;
    }
  }
  &.loyalityContainer {
    .loyal-head-wrap {
      display: flex;
      justify-content: space-between;
      padding-left: 25px;
      padding-right: 25px;
      border-radius: 25px;
      margin-right: 55px;
      padding-bottom: 15px;
      background: var(--darkGray);
      border: 2px solid var(--white);
      @media (max-width: 768px) {
        flex-direction: column;
      }
      p,
      span {
        @media (max-width: 768px) {
          margin-bottom: 0px;
          font-size: 13px;
        }
      }
    }

    .coinbox {
      font-size: 18px;
      font-weight: 500;
      @media (max-width: 768px) {
        margin-bottom: 10px;
      }
      .coin-inner-head {
        display: flex;
        align-items: center;
      }
      .coinBoxSubtitleText {
        margin-right: 10px;
      }
      .coin-inner-bottom {
        font-size: 18px;
        font-weight: 600;
        h6 {
          margin-top: 0;
          margin-bottom: 0;
        }
      }
    }
    .levelBox {
      font-size: 18px;
      font-weight: 600;
      .titleText {
        margin-top: 0;
        margin-bottom: 0;
      }
    }
    .progressBarContainer {
      @media (max-width: 768px) {
        text-align: center;
      }
      .levelImg {
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        margin-top: 15px;
        img {
          width: 80px;
        }
        .levelNumber {
          position: absolute;
          font-size: 35px;
          font-weight: 800;
          top: 33px;
        }
      }
      .levelNumberText {
        text-align: center;
        font-size: 35px;
        font-weight: 900;
        margin-top: 0px;
        margin-bottom: 30px;
      }
      .progressParent {
        background: var(--darkGray);
        border-radius: 36px;
        min-width: 120px;
        mix-blend-mode: normal;
        padding: 0.75rem;
        position: relative;
        .MuiLinearProgress-determinate {
          background: rgb(255, 176, 24);
          border-radius: 36px;
          height: 1rem;
        }
        .progressNumber {
          align-items: center;
          background-color: white;
          border-radius: 50%;
          color: #010537;
          display: flex;
          font-size: 0.75rem;
          font-weight: 900;
          height: 2.125rem;
          justify-content: center;
          position: absolute;
          top: 5px;
          width: 2.125rem;
        }
      }
    }
  }
`;

export const NoDataContainer = styled.div`
  width: 500px;
  margin: 0px auto;
  color: white;
  padding-top: 30px;
  height: 450px;
  display: flex;
  align-items: center;
  justify-content: center;
`;
