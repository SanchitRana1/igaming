import { oddsFormats } from "../../../SportsBookNode/utils/common/constants";

export const initialState = {
  loading: false,
  success: false,
  error: false,
  countries: [],
  liveCountries: [],
  sports: [],
  leagues: "",
  selectedSportId: "",
  selectedSportName: "",
  search: "",
  selectedSportImg: "/images/sport-book/default-sports.svg",
  selectedOddsFormat: oddsFormats[0],
  topSports: [],
  topLeaguesLoading: false,
  selectedTopSport: {},
  popularCountryLoading: false,
  popularCountryData: [],
  topCountry: [],
  countryLeague: [],
  selectedCountryId: "",
  selectedLeagueId: "",
  leaguesLoading: false,
  tennisTopleagues: [],
  topLeagueSport: "",

  // top sports
  topSportsLoading: false,
  topSportsSuccess: false,
  topSportsFailure: false,
  topSportsData: null,
  FavouritSportId:""
};
