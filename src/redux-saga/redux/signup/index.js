import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    field : {
        sms: 2,
        email: 2,
        phone: 0,
        gender: 2,
        address: 0,
        lastName: 2,
        password: 2,
        username: 2,
        firstName: 2,
        newsLetter: 0,
        countryCode: 0,
        dateOfBirth: 2,
        currencyCode: 0,
        confirmPassword: 2,
        preferredLanguage: 0,
        referralCode: 2,
        captcha: 1	
    },
    regFields : null,
    signupLoading:false,
    showUserSignupPopup:false,
    ShowUserVerifyEmailPopup:false
  };



  const signupSlice = createSlice({
    name: "signup",
    initialState,
    reducers: {
        getUserRegistrationFieldStart:(state)=>{
         state.regFields = initialState?.field
        },
        getUserSignUpStart:(state)=>{
            state.signupLoading = true
        },
        getUserSignUpSuccess:(state,action)=>{
            state.userDetails = action?.payload?.userDetails
            state.signupLoading = false
        },
        getUserSignUpFailure:(state)=>{
            state.signupLoading = false
        },
        setShowUserSignupPopup:(state,action)=>{
            state.showUserSignupPopup = action?.payload
        },
        setShowUserVerifyEmailPopup:(state,action)=>{
            state.ShowUserVerifyEmailPopup = action?.payload
        }


  }});



  export const {
   
    getUserRegistrationFieldStart,
    getUserSignUpStart,
    getUserSignUpSuccess,
    getUserSignUpFailure,
    setShowUserSignupPopup,
    setShowUserVerifyEmailPopup
  } = signupSlice.actions;
  
  export default signupSlice.reducer;
  