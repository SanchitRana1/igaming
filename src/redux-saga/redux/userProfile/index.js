import { createSlice } from "@reduxjs/toolkit";
// import { verifyEmail } from "redux-thunk/thunk/auth.thunk";


const initialState = {
   loading:false,
   profileData:null,
   emailLoading:false,
   countryLoading:false,
   countryList:[],
   addressLoading:false,
   addressData:[],
   userTransactionLoading:false,
   userTransactionData:[],
   documentLableLoading:false,
   documentLableData:[],
   documentInfoLoading:false,
   documentInfo:[],
   uploadDocumentLoading:false,
   uploadDocument:null,
   limitLoading:false,
   gamblingLimit:[],
   updateLimitLoading:false,
   updateLimit:[],
   updateSessionLoading:false,
   updateSession:[],
   profilePicLoading: false,
   userProfilePic: null,
   profilePicRemoveLoading: false,
   profileImageLoading: false,
   progileImage: null
  };



  const userProfile = createSlice({
    name: "userProfile",
    initialState,
    reducers: {
        updateUserProfileStart:(state)=>{
            state.loading = true
        } ,
        updateUserProfileSuccess:(state,action)=>{
            state.loading = false
            state.profileData = action.payload
        },
        updateUserProfileFailure:(state)=>{
            state.loading = false
        },
        verifyEmailStart:(state)=>{
           state.emailLoading = false
        },
        verifyEmailSuccess:(state)=>{
            state.emailLoading = true
        },
        verifyEmailFailure:(state)=>{
            state.emailLoading = false
        },
        getCountryStart:(state)=>{
          state.countryLoading = true
        },
        getCountrySuccess:(state,action)=>{
            state.countryLoading = false
            state.countryList = action?.payload?.countries
        },
        getCountryFailure:(state)=>{
            state.countryLoading = false
        },
        getAddressStart:(state)=>{
            state.addressLoading = false
        },
        getAdressSuccess:(state,action)=>{
            state.addressData = action.payload?.address
            state.addressLoading = false
        },
        getAdressFailure:(state)=>{
            state.addressLoading = false
        },
        updateAddressStart:(state)=>{
            state.addressLoading = true
        },
        updateAddressSuccess:(state)=>{
            state.addressLoading = false
        },
        updateAddressFailure:(state)=>{
            state.addressLoading = false
        },
        getUserTransactionStart:(state)=>{
        state.userTransactionLoading = true
        },
        getUserTransactionSuccess:(state,action)=>{
            state.userTransactionLoading = false
            state.userTransactionData = action.payload
        },
        getUserTransactionFailure:(state)=>{
          state.userTransactionLoading = false
        },
        getDocumentLableStart:(state)=>{
            state.documentLableLoading = true
        },
        getDocumentLableSuccess:(state,action)=>{
            state.documentLableLoading = false
            state.documentLableData = action?.payload?.documentLabels
        },
        getDocumentLableFailure:(state)=>{
            state.documentLableLoading = false
        },
        getDocumentInfoStart:(state)=>{
            state.documentInfoLoading = true
        }, 
        getDocumentInfoSuccess:(state,action)=>{
            state.documentInfo = action?.payload?.result
            state.documentInfoLoading = false
        },
        getDocumentInfoFailure:(state)=>{
            state.documentInfoLoading = false
        },
        uploadDocumentStart:(state)=>{
            state.uploadDocumentLoading = true
        },
        uploadDocumentSuccess:(state,action)=>{
            state.uploadDocumentLoading = false
            state.uploadDocument = action.payload
        },
        uploadDocumentFailure:(state)=>{
            state.uploadDocumentLoading = false
        },
        getGamblimingLimitStart:(state)=>{
            state.limitLoading = true
            state.gamblingLimit = []
        },
        getGamblingLimitSuccess:(state,action)=>{
            state.limitLoading = false
            state.gamblingLimit = action.payload?.limits
        },
        getGamblingLimitFailure:(state)=>{
            state.limitLoading = false
            state.gamblingLimit = []
        },
        getUpdateLimitStart:(state)=>{
            state.updateLimitLoading = true
        },
        getUpdateLimitSuccess:(state,action)=>{
            state.updateLimitLoading = false
            state.updateLimit = action.payload
            state.limitLoading = true
        },
        getUpdateLimitFailure:(state)=>{
            state.updateLimitLoading = false
        },
        getUpdateSelfExecuionStart:(state)=>{
            state.selfExecutionLoading = true
        },
        getUpdateSelfExecutionSuccess:(state,action)=>{
            state.selfExecution = action.payload
            state.selfExecutionLoading = false
        },
        getUpdateSelfExecuionFailure:(state)=>{
            state.selfExecutionLoading = false
        },
        getUpdateSessionStart:(state)=>{
            state.updateSessionLoading = true
        },
        getUpdateSessionSuccess:(state,action)=>{
            state.updateSessionLoading = false
            state.updateSession = action.payload
        },
        getUpdateSessionFailure:(state)=>{
            state.updateSessionLoading = false
        },
        userProfilePictureUploadStart: (state) => {
            state.profilePicLoading = true
            state.userProfilePic = null
        },
        userProfilePictureUploadSuccess: (state, action) => {
            state.profilePicLoading = false
            state.userProfilePic = action?.payload
            state.progileImage = action?.payload?.profileImage
        },
        userProfilePictureUploadFail: (state) => {
            state.profilePicLoading = false
            state.userProfilePic = null
        },
        userProfilePictureRemoveStart: (state) => {
            state.profilePicRemoveLoading = true
        },
        userProfilePictureRemoveSuccess: (state) => {
            state.profilePicRemoveLoading = false
            state.userProfilePic = null
            state.progileImage = null
        },
        userProfilePictureRemoveFail: (state) => {
            state.profilePicRemoveLoading = false
        },
        getUserProfileImageStart: (state)=> {
            state.profileImageLoading = true
            state.progileImage = null
        },
        getUserProfileImageSuccess: (state, action)=> {
            state.profileImageLoading = false
            state.progileImage = action?.payload?.profileImage
        },
        getUserProfileImageFail: (state)=> {
            state.profileImageLoading = false
            state.progileImage = null
        },

       
  }});



  export const {   
    updateUserProfileStart,
    updateUserProfileSuccess,
    updateUserProfileFailure,
    verifyEmailStart,
    verifyEmailSuccess,
    verifyEmailFailure,
    getCountryStart,
    getCountrySuccess,
    getCountryFailure,
    getAddressStart,
    getAdressSuccess,
    getAdressFailure,
    updateAddressStart,
    updateAddressSuccess,
    updateAddressFailure,
    getUserTransactionStart,
    getUserTransactionSuccess,
    getUserTransactionFailure,
    getDocumentLableStart,
    getDocumentLableSuccess,
    getDocumentLableFailure,
    getDocumentInfoStart,
    getDocumentInfoSuccess,
    getDocumentInfoFailure,
    uploadDocumentStart,
    uploadDocumentSuccess,
    uploadDocumentFailure,
    getGamblimingLimitStart,
    getGamblingLimitSuccess,
    getGamblingLimitFailure,
    getUpdateLimitStart,
    getUpdateLimitSuccess,
    getUpdateLimitFailure,
    getUpdateSelfExecuionStart,
    getUpdateSelfExecutionSuccess,
    getUpdateSelfExecuionFailure,
    getUpdateSessionStart,
    getUpdateSessionSuccess,
    getUpdateSessionFailure,
    userProfilePictureUploadStart,
    userProfilePictureUploadSuccess,
    userProfilePictureUploadFail,
    userProfilePictureRemoveStart,
    userProfilePictureRemoveSuccess,
    userProfilePictureRemoveFail,
    getUserProfileImageStart,
    getUserProfileImageSuccess,
    getUserProfileImageFail,
  } = userProfile.actions;
  
  export default userProfile.reducer;
  