import { createSlice  , current} from "@reduxjs/toolkit";

const initialState = {
  casinoProviders: null,
  casinoProvidersLoading: false,
  casinoProvidersError: false,
  casinoProvidersSuccess: false,

  casinoCategories: null,
  casinoCategoriesLoading: false,
  casinoCategoriesError: false,
  casinoCategoriesSuccess: false,

  casinoSubcategories: null,
  casinoSubcategoriesLoading: false,
  casinoSubcategoriesError: false,
  casinoSubcategoriesSuccess: false,

  casinoGames: null,
  casinoGamesLoading: false,
  casinoGamesError: false,
  casinoGamesSuccess: false,

  casinoAllGames: null,
  casinoAllGamesLoading: false,
  casinoAllGamesError: false,
  casinoAllGamesSuccess: false,

  casinoCategoryGames: null,
  casinoCategoryGamesLoading: false,
  casinoCategoryGamesError: false,
  casinoCategoryGamesSuccess: false,

  casinoFavorites: null,
  casinoFavoritesLoading: false,
  casinoFavoritesError: false,
  casinoFavoritesSuccess: false,
  casinoFavouriteMoreLoading:false,

  addToFavGamesLoading: false,
  addToFavGamesSuccess: false,
  addToFavGamesError: false,

  casinoTransactionLoading: false,
  casinoTransactionData: null,
  recentGameLoading: false,
  recentGameData: [],
  recentGamemoreLoading: false,
  casinoFavouriteLegth:0

};

const casinoSlice = createSlice({
  name: "casino",
  initialState,
  reducers: {
    getCasinoProvidersStart: (state) => ({
      ...state,
      casinoProviders: null,
      casinoProvidersError: false,
      casinoProvidersSuccess: false,
      casinoProvidersLoading: true
    }),
    getCasinoProvidersSuccess: (state, action) => ({
      ...state,
      casinoProvidersError: false,
      casinoProvidersLoading: false,
      casinoProviders: action && action.payload,
      casinoProvidersSuccess: true
    }),
    getCasinoProvidersFailure: (state) => ({
      ...state,
      casinoProvidersError: true,
      casinoProviders: null,
      casinoProvidersLoading:  false,
      casinoProvidersSuccess: false,
    }),

    getCasinoCategoriesStart: (state) => ({
      ...state,
      casinoCategoriesLoading: true,
      casinoCategories: null,
      casinoCategoriesError: false,
      casinoCategoriesSuccess: false,
    }),
    getCasinoCategoriesSuccess: (state, action) => ({
      ...state,
      casinoCategoriesLoading: false,
      casinoCategories: action && action.payload,
      casinoCategoriesSuccess: true,
      casinoCategoriesError: false,
    }),
    getCasinoCategoriesFailure: (state) => ({
      ...state,
      casinoCategoriesError: true,
      casinoCategories: null,
      casinoCategoriesLoading: false,
      casinoCategoriesSuccess: false,
    }),

    getCasinoSubcategoriesStart: (state) => ({
      ...state,
      casinoSubcategoriesLoading: true,
      casinoSubcategories: null,
      casinoSubcategoriesError: false,
      casinoSubcategoriesSuccess: false,
    }),
    getCasinoSubcategoriesSuccess: (state, action) => ({
      ...state,
      casinoSubcategoriesLoading: false,
      casinoSubcategories: action && action.payload,
      casinoSubcategoriesSuccess: true,
      casinoSubcategoriesError: false,
    }),
    getCasinoSubcategoriesFailure: (state) => ({
      ...state,
      casinoSubcategories: null,
      casinoSubcategoriesLoading: false,
      casinoSubcategoriesSuccess: false,
      casinoSubcategoriesError: true
    }),

    getCasinoGamesStart: (state) => ({
      ...state,
      casinoGamesError: false,
      casinoGamesSuccess: false,
      casinoGamesLoading: true
    }),
    getCasinoGamesSuccess: (state, action) => {
      const { data, isLoadMoreClicked } = action && action.payload
      return ({
        ...state,
        casinoGamesError: false,
        casinoGamesLoading: false,
        casinoGames: isLoadMoreClicked ?
          {
            ...state.casinoGames,
            rows: [...(state.casinoGames?.rows || []), ...(data?.rows || [])]
          } :
          data,
        casinoGamesSuccess: true
      })
    },
    getCasinoGamesFailure: (state) => ({
      ...state,
      casinoGames: null,
      casinoGamesLoading: false,
      casinoGamesSuccess: false,
      casinoGamesError: true
    }),

    getCasinoAllGamesStart: (state) => ({
      ...state,
      // casinoAllGames: null,
      casinoAllGamesLoading: true,
      casinoAllGamesError: false,
      casinoAllGamesSuccess: false,
    }),
    getCasinoAllGamesSuccess: (state, action) => {
      const { data, isLoadMoreClicked } = action && action.payload
      return ({
        ...state,
        casinoAllGamesLoading: false,
        casinoAllGames: isLoadMoreClicked ?
          {
            ...state.casinoAllGames,
            rows: [...(state.casinoAllGames?.rows || []), ...(data?.rows || [])]
          } :
          data,
        casinoAllGamesError: false,
        casinoAllGamesSuccess: true,
      })
    },
    getCasinoAllGamesFailure: (state) => ({
      ...state,
      casinoAllGames: null,
      casinoAllGamesLoading: false,
      casinoAllGamesError: true,
      casinoAllGamesSuccess: false,
    }),

    getCasinoCategoryGamesStart: (state) => ({
      ...state,
      casinoCategoryGames: null,
      casinoCategoryGamesError: false,
      casinoCategoryGamesSuccess: false,
      casinoCategoryGamesLoading: true
    }),
    getCasinoCategoryGamesSuccess: (state, action) => ({
      ...state,
      casinoCategoryGamesError: false,
      casinoCategoryGamesLoading: false,
      casinoCategoryGames: action && action.payload,
      casinoCategoryGamesSuccess: true
    }),
    getCasinoCategoryGamesFailure: (state) => ({
      ...state,
      casinoCategoryGames: null,
      casinoCategoryGamesLoading: false,
      casinoCategoryGamesSuccess: false,
      casinoCategoryGamesError: true
    }),

    getCasinoFavoritesStart: (state,action) => ({
      ...state,
      casinoFavoritesError: false,
      casinoFavoritesSuccess: false,
      casinoFavoritesLoading:!action.payload.casinoFavouriteLoadMore,
      casinoFavouriteMoreLoading:!!action.payload.casinoFavouriteLoadMore,
    }),
    getCasinoFavoritesSuccess: (state, action) =>({    
      ...state,
      casinoFavoritesError: false,
      casinoFavoritesLoading: false,
      casinoFavoritesSuccess: true,
      casinoFavouriteMoreLoading: false,
      casinoFavorites: action.payload.casinoFavouriteLoadMore ? {
        ...state.casinoFavorites,count: action.payload.count,
        rows: [...state.casinoFavorites.rows, ...action.payload.rows]
      }
    : action.payload ,
    casinoFavouriteLength:  action.payload.casinoFavouriteLoadMore ? {
      ...state.casinoFavouriteLength,
      rows: [...state.casinoFavouriteLength.rows, ...action.payload.rows]
    } : action.payload
    }),
    getCasinoFavoritesFailure: (state) => ({
      ...state,
      casinoFavorites: null,
      casinoFavoritesLoading: false,
      casinoFavoritesSuccess: false,
      casinoFavoritesError: true,
      casinoFavouriteMoreLoading: false,
    }),

    addToFavGamesStart: (state) => ({
      ...state,
      addToFavGamesError: false,
      addToFavGamesSuccess: false,
      addToFavGamesLoading: true
    }),
    addToFavGamesSuccess: (state, action) => {
     if(action.payload.isFavouritePage){
      const casinoFavouritRow = state?.casinoFavorites?.rows?.filter((game)=>game.casinoGameId != action.payload.casinoGameId)
      state.casinoFavorites = {...state.casinoFavorites , rows: casinoFavouritRow}
      return
     }

      const casinoGameRows = state?.casinoGames?.rows?.map(game => {
        if (game.casinoGameId === action.payload.casinoGameId) {
           if(action.payload.favStatus){
            return { ...game, favorite: [{casinoGameId: game.casinoGameId ,favStatus:action.payload.favStatus}] }
           } 
             return { ...game, favorite: [] }
                 
          
        }
        return game   
      })


    
      const recemtGameRows = state?.recentGameData?.recentsGames?.map(game => {
          if (game.casino_game_id === action.payload.casinoGameId) {
             if(action.payload.favStatus){
              return { ...game, favouriteGame:  action.payload.casinoGameId}
             } 
               return { ...game, favouriteGame: null }              
          }
          return game   
        })
    

      return ({
        ...state,
        casinoGames: { ...state.casinoGames, rows: casinoGameRows },
        recentGameData: { ...state.recentGameData, recentsGames:recemtGameRows},
        addToFavGamesError: false,
        addToFavGamesSuccess: true,
        addToFavGamesLoading: false
      })

   
    },
    addToFavGamesFailure: (state) => ({
      ...state,
      addToFavGamesError: true,
      addToFavGamesSuccess: false,
      addToFavGamesLoading: false
    }),
    getCasinoTransactionStart: (state) => {
      state.casinoTransactionLoading = true
    },
    getCasinoTransactionSuccess: (state, action) => {
      state.casinoTransactionData = action.payload
      state.casinoTransactionLoading = false
    },
    getCasinoTransactionFailure: (state) => {
      state.casinoTransactionLoading = false
    },


    getRecentGameStart: (state, action) => {
      if (action.payload.recentGameLoadMore) {
        state.recentGamemoreLoading = true
      } else {
        state.recentGameLoading = true
      }
    },

    getRecentGameSuccess: (state, action) => {
      if (action.payload.recentGameLoadMore) {
        state.recentGamemoreLoading = false
        state.recentGameData = { ...state.recentGameData, recentsGames: [...state.recentGameData.recentsGames, ...action.payload.recentsGames] }
      } else {
        state.recentGameLoading = false
        state.recentGameData = action.payload
      }


    },
    getRecentGameFailure: (state, action) => {
      if (action.payload?.recentGameLoadMore) {
        state.recentGamemoreLoading = false
      } else {
        state.recentGameLoading = false
      }
    }
  }
});

export const {
  getCasinoProvidersStart,
  getCasinoProvidersSuccess,
  getCasinoProvidersFailure,

  getCasinoCategoriesStart,
  getCasinoCategoriesSuccess,
  getCasinoCategoriesFailure,

  getCasinoSubcategoriesStart,
  getCasinoSubcategoriesSuccess,
  getCasinoSubcategoriesFailure,

  getCasinoGamesStart,
  getCasinoGamesSuccess,
  getCasinoGamesFailure,

  getCasinoCategoryGamesStart,
  getCasinoCategoryGamesSuccess,
  getCasinoCategoryGamesFailure,

  getCasinoFavoritesStart,
  getCasinoFavoritesSuccess,
  getCasinoFavoritesFailure,

  addToFavGamesStart,
  addToFavGamesSuccess,
  addToFavGamesFailure,

  getCasinoTransactionStart,
  getCasinoTransactionSuccess,
  getCasinoTransactionFailure,

  getRecentGameStart,
  getRecentGameSuccess,
  getRecentGameFailure,

  getCasinoAllGamesStart,
  getCasinoAllGamesSuccess,
  getCasinoAllGamesFailure

} = casinoSlice.actions;

export default casinoSlice.reducer;
