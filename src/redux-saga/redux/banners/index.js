import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  loading: false,
  success: false,
  error: false,
  banners: [],

  sbBannersLoading: false,
  sbBannersSuccess: false,
  sbBannersError: false,
  sbBanners: [],

  homeBannersLoading: false,
  homeBannersSuccess: false,
  homeBannersError: false,
  homeBanners: [],
}

const bannerSlice = createSlice({
  name: 'sportbook_banner',
  initialState,
  reducers: {
    getBannerStart: (state) => {
      state.loading = true
      state.success = false
      state.error = false
    },
    getBannerSuccess: (state, action) => {
      state.loading = false
      state.success = true
      state.error = false
      state.banners = action?.payload
    },
    getBannerFailure: (state) => {
      state.loading = false
      state.success = false
      state.error = true
    },
    getSportsbookBannerStart: (state) => {
      state.sbBannersLoading = true
      state.sbBannersSuccess = false
      state.sbBannersError = false
    },
    getSportsbookBannerSuccess: (state, action) => {
      state.sbBannersLoading = false
      state.sbBannersSuccess = false
      state.sbBannersError = false
      state.sbBanners = action?.payload
    },
    getSportsbookBannerFailure: (state) => {
      state.sbBannersLoading = false
      state.sbBannersSuccess = false
      state.sbBannersError = true
    },
    getHomeBannerStart: (state) => {
      state.homeBannersLoading = true
      state.homeBannersSuccess = false
      state.homeBannersError = false
    },
    getHomeBannerSuccess: (state, action) => {
      state.homeBannersLoading = false
      state.homeBannersSuccess = false
      state.homeBannersError = false
      state.homeBanners = action?.payload
    },
    getHomeBannerFailure: (state) => {
      state.homeBannersLoading = false
      state.homeBannersSuccess = false
      state.homeBannersError = true
    }
  }
})

export const {
  getBannerStart,
  getBannerSuccess,
  getBannerFailure,
  getSportsbookBannerSuccess,
  getSportsbookBannerFailure,
  getSportsbookBannerStart,
  getHomeBannerFailure,
  getHomeBannerStart,
  getHomeBannerSuccess
} = bannerSlice.actions

export default bannerSlice.reducer;
