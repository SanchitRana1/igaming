/* eslint-disable react/jsx-filename-extension */
import React, { Suspense } from 'react';
import ErrorBoundary from 'components/layout/ErrorBoundary/index';
// import Loader from 'components/ui-kit/Loader/index'
import MainLoader from 'components/ui-kit/Loader/MainLoader/index';
import { Provider } from 'react-redux';
// eslint-disable-next-line import/no-extraneous-dependencies
import { PersistGate } from 'redux-persist/integration/react';
import store, { persistor } from 'redux-thunk/store';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Routes from 'routes/index';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';

const App = () => {
  const getDarkTheme = () => ({
    palette: {
      mode: "dark",
      // type: 'light',
      primaryBG: {
        live: "",
        700: "#000",      // black color accordian color
        600: "#130516",   // black casino header
        500: "#170D1C",   // black color on header
        450: "#2f0746",   // darkshade grey
        400: "#2b2e3b",   // dark purple on header
        300: "#212532",   // light purple outcome container color
      },
      secondaryBG: {
        // 600 :"rgba(255, 255, 255, 0.12)", //place bet button
        // 500:"#949494",       // grey
        // 400:"#FFFFFF",       // white
        // 350:"#8816c4",       //scroller color
        main: "#ffd200"
      },
      primaryText: {
        200: "#949494",     // grey
        100: "#FFFFFF",    // white
      },
      secondaryText: {
        200: "#000",    // black color on header
        150: "#230E2F", // dark purple
        100: "#ffd200"  // yellow color
      },
      scroll: {
        350: "#8816c4", // scroller color
      },
      myBetBtnBG: {
        600: "#949494",  // grey
        500: "#FF006B",  // pink color on mybet page
        400: "#0FF",    // light blue color on mybet page
        300: "#0F6",    // green color on mybet,
      },
      resultHighlightOutcome: "#00FF66",

      betSlipGreadient: "linear-gradient(90deg, #2b2e3b 4.63%, #212532 94.29%)",


      action: {},
      background: {
        // default: "#000000",
      },
      primary1: {
        // color: "#440073", // purple
        color: "#2f0746"
      },
      primary2: {
        color: "#ffd200" // yellow
      },
      primary3: {
        color: "#170d1c" // black
      },
      primary4: {
        color: "#330244" // dark purple
      },
      text: {},
      table: {}
    },
    overrides: {
      MuiCssBaseline: {
        "@global": {
          "*::-webkit-scrollbar": {
            width: "0.4em"
          },
          "*::-webkit-scrollbar-track": {
            "-webkit-box-shadow": "inset 0 0 6px rgba(0,0,0,0.00)"
          },
          "*::-webkit-scrollbar-thumb": {
            backgroundColor: "rgba(0,0,0,.3)",
            borderRadius: 10
          }
        }
      },
      MuiList: {},
      MuiTab: {
        // root: {
        //   "&$selected": {
        //     color: "#eeeeee !important",
        //     backgroundColor: "#8b5ef9 !important"
        //   },
        // },
      },
      MuiContainer: {},
      MuiTableCell: {}
    },
    typography: {
      fontFamily: "Rubik",
      fontWeight: "700"
    }
  });
  const selectTheme = getDarkTheme();
  const theme = createTheme(selectTheme);

  return (
    <Suspense fallback={<MainLoader />}>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <ErrorBoundary>
            <ToastContainer
              position="top-right"
              autoClose={5000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="colored"
              className="custom-toaster-container"
            />
            <ThemeProvider theme={theme}>
              <Routes />
            </ThemeProvider>
          </ErrorBoundary>
        </PersistGate>
      </Provider>
    </Suspense>
  );
};

export { store };

export default App;
