
import { lazy } from "react";

import { SPORTBOOK_ROUTES } from "SportsBookNode/utils/common/routes";


export const SPORTS_ROUTE = [

  {
    path: SPORTBOOK_ROUTES.MYBETS,
    component: lazy(() => import("../SportsBookNode/sportsbookPages/MyBets/index")),
    private: true,
    version: 2,
    showHeader: true,
    showFooter: true,
  },
  {
    path: SPORTBOOK_ROUTES.RESULT,
    component: lazy(() => import("../SportsBookNode/sportsbookPages/Result/index")),
    private: false,
    version: 2,
    showHeader: true,
    showFooter: true,
  },
  {
    path: `${SPORTBOOK_ROUTES.FAVOURITES}${':sportId?'}`,
    component: lazy(
      () => import("../SportsBookNode/sportsbookPages/Favorites/index")
    ),
    private: true,
    version: 2,
    showHeader: true,
    showFooter: true,
  },
  {
    path: SPORTBOOK_ROUTES.EXTRAMARKET,
    component: lazy(
      () => import("../SportsBookNode/sportsbookPages/ExtraMarkets/index")
    ),
    private: false,
    version: 2,
    showHeader: true,
    showFooter: true,
  },
  {
    path: `${SPORTBOOK_ROUTES.HOME}:sportId`,
    component: lazy(
      () => import("../SportsBookNode/sportsbookPages/SportsBookHome/index")
    ),
    private: false,
    version: 2,
    showHeader: true,
    showFooter: true,
  },
  {
    path: SPORTBOOK_ROUTES.SPORTS,
    component: lazy(
      () => import("../SportsBookNode/sportsbookPages/SportsBookHome/index")
    ),
    private: false,
    version: 2,
    showHeader: true,
    showFooter: true,
  },
  // Adding same route for achiving previous sportbook routes to open with new
  //   {
  //     path: SPORTBOOK_ROUTES.MYBETS2,
  //     component: lazy(() => import("../SportsBookNode/sportsbookPages/MyBets/index")),
  //     private: true,
  //     version: 1,
  //      showHeader: true,
  //     showFooter: true,
  //   },
  //   {
  //     path: SPORTBOOK_ROUTES.RESULT2,
  //     component: lazy(() => import("../SportsBookNode/sportsbookPages/Result/index")),
  //     private: false,
  //     version: 1
  //   },
  //   {
  //     path: SPORTBOOK_ROUTES.FAVOURITES2,
  //     component: lazy(
  //       () => import("../SportsBookNode/sportsbookPages/Favorites/index")
  //     ),
  //     private: true,
  //     version: 1
  //   },
  //   {
  //     path: SPORTBOOK_ROUTES.EXTRAMARKET2,
  //     component: lazy(
  //       () => import("../SportsBookNode/sportsbookPages/ExtraMarkets/index")
  //     ),
  //     private: false,
  //     version: 1
  //   },
  //   {
  //     path: `${SPORTBOOK_ROUTES.HOME2  }:sportId`,
  //     component: lazy(
  //       () => import("../SportsBookNode/sportsbookPages/SportsBookHome/index")
  //     ),
  //     private: false,
  //     version: 1
  //   },
  //   {
  //     path: SPORTBOOK_ROUTES.SPORTS2,
  //     component: lazy(
  //       () => import("../SportsBookNode/sportsbookPages/SportsBookHome/index")
  //     ),
  //     private: false,
  //     version: 1
  //   }
];


export const sportsbookV2 = {
  path: SPORTBOOK_ROUTES.LAYOUT,
  component: lazy(() => import("../SportsBookNode/sportsbookPages/Layout/index")),
  isPrivate: false,
  showHeader: true,
  showFooter: true
}
