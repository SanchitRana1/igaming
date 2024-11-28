import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "@redux-saga/core";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";
import reducer from "./redux/index"

import rootSaga from "../redux-saga/saga";

const sagaMiddleware = createSagaMiddleware();


const persistConfig = {
  key: "root",
  storage,
  whitelist: ["SBbetslip", "SBgeneral", "SBsettings", "SBglobalPersist"]
};

const persistedReducer = persistReducer(persistConfig, reducer);



const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: true, // Default value, can be omitted if you want
      serializableCheck: false, // Necessary for redux-persist
    }).concat(sagaMiddleware), // Add both thunk and saga middleware
  devTools: process.env.NODE_ENV !== 'production', // Enable Redux DevTools in development
});

sagaMiddleware.run(rootSaga);


export const persistor = persistStore(store);

export default store;
