import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    blogloading: false,
    blogData:[],

    blogBySlugLoading:false,
    blogBySlugData:{},

    blogloadMoreLoading : false
}

const bannerSlice = createSlice({
    name: 'blog',
    initialState,
    reducers: {
        getblogStart: (state,action) => {
            if(action.payload.blogLoadMore){
                state.blogloadMoreLoading = true
            } else {
                state.blogloading = true 
            }
                     
        },
        getBlogSuccess: (state, action) => {
            
            if(action.payload.blogLoadMore) {
                state.blogData = {...state.blogData,rows:[...state.blogData.rows, ...action.payload.rows]}
                state.blogloadMoreLoading = false
            } else {
                state.blogData = action?.payload
                state.blogloading = false
            }
           
        },
        getBlogFailure: (state) => {
            state.blogloading = false
            state.blogloadMoreLoading = false
        },
        getBlogBySlugStart:(state)=>{
            state.blogBySlugLoading = true
        },
        getBlogBySlugSuccess:(state , action)=>{
            state.blogBySlugLoading = false
            state.blogBySlugData = action.payload
        },
        getBlogBySlugFailure:(state)=>{
            state.blogBySlugLoading = false
        },
    }
})

export const {
    getblogStart,
    getBlogSuccess,
    getBlogFailure,
    getBlogBySlugStart,
    getBlogBySlugSuccess,
    getBlogBySlugFailure
} = bannerSlice.actions

export default bannerSlice.reducer;