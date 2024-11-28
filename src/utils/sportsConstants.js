import alpineskiing from 'components/ui-kit/Icons/sports-icon/alpineskiing.svg';
import aussierules from 'components/ui-kit/Icons/sports-icon/aussierules.svg';
import badminton from 'components/ui-kit/Icons/sports-icon/badminton.svg';
import bandy from 'components/ui-kit/Icons/sports-icon/bandy.svg';
import baseball from 'components/ui-kit/Icons/sports-icon/baseball.svg';
import basketball from 'components/ui-kit/Icons/sports-icon/basketball.svg';
import biathlon from 'components/ui-kit/Icons/sports-icon/biathlon.svg';
import boxing from 'components/ui-kit/Icons/sports-icon/boxing.svg';
import cycling from 'components/ui-kit/Icons/sports-icon/cycling.svg';
import floorball from 'components/ui-kit/Icons/sports-icon/floorball.svg';
import formula from 'components/ui-kit/Icons/sports-icon/formula.svg';
import futsal from 'components/ui-kit/Icons/sports-icon/futsal.svg';
import gaelicfootball from 'components/ui-kit/Icons/sports-icon/gaelicfootball.svg';
import gaelichurling from 'components/ui-kit/Icons/sports-icon/gaelichurling.svg';
import golf from 'components/ui-kit/Icons/sports-icon/golf.svg';
import handball from 'components/ui-kit/Icons/sports-icon/handball.svg';
import icehockey from 'components/ui-kit/Icons/sports-icon/icehockey.svg';
import kabbadi from 'components/ui-kit/Icons/sports-icon/kabbadi.svg';
import mma from 'components/ui-kit/Icons/sports-icon/mma.svg';
import rocketleague from 'components/ui-kit/Icons/sports-icon/rocket-league.svg';
import rugby from 'components/ui-kit/Icons/sports-icon/rugby.svg';
import skijumping from 'components/ui-kit/Icons/sports-icon/skijumping.svg';
import snooker from 'components/ui-kit/Icons/sports-icon/snooker.svg';
import soccer from 'components/ui-kit/Icons/sports-icon/soccer.svg';
import specials from 'components/ui-kit/Icons/sports-icon/specials.svg';
import squash from 'components/ui-kit/Icons/sports-icon/squash.svg';
import tabletennis from 'components/ui-kit/Icons/sports-icon/tabletennis.svg';
import tennis from 'components/ui-kit/Icons/sports-icon/tennis.svg';
import volleyball from 'components/ui-kit/Icons/sports-icon/volleyball.svg';
import waterpolo from 'components/ui-kit/Icons/sports-icon/waterpolo.svg';
import darts from 'components/ui-kit/Icons/sports-icon/darts.svg';

export const SPORTS = [
  {
    id: 1,
    providerId: '1',
    name: 'Soccer',
    isActive: true,
  },
  {
    id: 6,
    providerId: '6',
    name: 'Handball',
    isActive: true,
  },
  {
    id: 17,
    providerId: '20',
    name: 'Table tennis',
    isActive: true,
  },
  {
    id: 2,
    providerId: '2',
    name: 'Basketball',
    isActive: true,
  },
  {
    id: 4,
    providerId: '4',
    name: 'Ice Hockey',
    isActive: true,
  },
  {
    id: 5,
    providerId: '5',
    name: 'Tennis',
    isActive: true,
  },
  {
    id: 9,
    providerId: '10',
    name: 'Boxing',
    isActive: true,
  },
  {
    id: 3,
    providerId: '3',
    name: 'Baseball',
    isActive: true,
  },
  {
    id: 7,
    providerId: '7',
    name: 'Floorball',
    isActive: true,
  },
  {
    id: 8,
    providerId: '9',
    name: 'Golf',
    isActive: true,
  },
  {
    id: 10,
    providerId: '12',
    name: 'Rugby',
    isActive: true,
  },
  {
    id: 12,
    providerId: '15',
    name: 'Bandy',
    isActive: true,
  },
  {
    id: 18,
    providerId: '22',
    name: 'Darts',
    isActive: true,
  },
  {
    id: 19,
    providerId: '23',
    name: 'Volleyball',
    isActive: true,
  },
  {
    id: 16,
    providerId: '19',
    name: 'Snooker',
    isActive: true,
  },
  {
    id: 56,
    providerId: '117',
    name: 'MMA',
    isActive: true,
  },
];

const SPORTS_PROVIDER_ID = {
  SOCCER: '1',
  BASKETBALL: '2',
  BASEBALL: '3',
  ICE_HOCKEY: '4',
  TENNIS: '5',
  HANDBALL: '6',
  FLOORBALL: '7',
  GOLF: '9',
  BOXING: '10',
  RUGBY: '12',
  AUSSIERULES: '13',
  BANDY: '15',
  FOOTBALL: '16',
  CYCLING: '17',
  SPECIALS: '18',
  SNOOKER: '19',
  TABLE_TENNIS: '20',
  DARTS: '22',
  VOLLEYBALL: '23',
  FIELD_HOCKEY: '24',
  WATERPOLO: '26',
  CURLING: '28',
  FUTSAL: '29',
  OLYMPICS: '30',
  BADMINTON: '31',
  BOWLS: '32',
  BEACH_VOLLEY: '34',
  ATHLETICS: '36',
  SQUASH: '37',
  LACROSSE: '39',
  FORMULA_1: '40',
  ALPINE_SKIING: '43',
  BIATHLON: '44',
  CROSS_COUNTRY: '46',
  NORDIC_COMBINED: '47',
  SKI_JUMPING: '48',
  SWIMMING: '52',
  SCHWINGEN: '56',
  BEACH_SOCCER: '60',
  PESAPALLO: '61',
  ROWING: '64',
  CANOEING: '72',
  ARCHERY: '75',
  EQUESTRIAN: '76',
  FENCING: '77',
  GYMNASTICS: '78',
  JUDO: '79',
  SAILING: '81',
  TRIATHLON: '84',
  WEIGHTLIFTING: '85',
  MOUNTAIN_BIKE: '88',
  DIVING: '96',
  TRACK_CYCLING: '97',
  RALLY: '101',
  ESPORT_LEAGUE_OF_LEGENDS: '110',
  MMA: '117',
  ESPORT_ROCKET_LEAGUE: '128',
  INDY_RACING: '129',
  SPEEDWAY: '131',
  GAELIC_FOOTBALL: '135',
  GAELIC_HURLING: '136',
  KABADDI: '138',
  FORMULA_E: '142',
  BASKETBALL_3X3: '155',
  TOURING_CAR_RACING: '188',
  MOTORCYCLE_RACING: '190',
  STOCK_CAR_RACING: '191',
  ESPORT_VALORANT: '194',
};

export const SPORTS_ICON = {
  [SPORTS_PROVIDER_ID.SOCCER]: soccer,
  [SPORTS_PROVIDER_ID.BASKETBALL]: basketball,
  [SPORTS_PROVIDER_ID.BASEBALL]: baseball,
  [SPORTS_PROVIDER_ID.ICE_HOCKEY]: icehockey,
  [SPORTS_PROVIDER_ID.TENNIS]: tennis,
  [SPORTS_PROVIDER_ID.HANDBALL]: handball,
  [SPORTS_PROVIDER_ID.FLOORBALL]: floorball,
  [SPORTS_PROVIDER_ID.GOLF]: golf,
  [SPORTS_PROVIDER_ID.BOXING]: boxing,
  [SPORTS_PROVIDER_ID.RUGBY]: rugby,
  [SPORTS_PROVIDER_ID.AUSSIERULES]: aussierules,
  [SPORTS_PROVIDER_ID.BANDY]: bandy,
  [SPORTS_PROVIDER_ID.CYCLING]: cycling,
  [SPORTS_PROVIDER_ID.SPECIALS]: specials,
  [SPORTS_PROVIDER_ID.SNOOKER]: snooker,
  [SPORTS_PROVIDER_ID.TABLE_TENNIS]: tabletennis,
  [SPORTS_PROVIDER_ID.DARTS]: darts,
  [SPORTS_PROVIDER_ID.VOLLEYBALL]: volleyball,
  [SPORTS_PROVIDER_ID.WATERPOLO]: waterpolo,
  [SPORTS_PROVIDER_ID.FUTSAL]: futsal,
  [SPORTS_PROVIDER_ID.BADMINTON]: badminton,
  [SPORTS_PROVIDER_ID.SQUASH]: squash,
  [SPORTS_PROVIDER_ID.FORMULA_1]: formula, // formula 1
  [SPORTS_PROVIDER_ID.ALPINE_SKIING]: alpineskiing,
  [SPORTS_PROVIDER_ID.BIATHLON]: biathlon,
  [SPORTS_PROVIDER_ID.SKI_JUMPING]: skijumping,
  [SPORTS_PROVIDER_ID.MMA]: mma,
  [SPORTS_PROVIDER_ID.ESPORT_ROCKET_LEAGUE]: rocketleague, // "ESport Rocket League",
  [SPORTS_PROVIDER_ID.GAELIC_FOOTBALL]: gaelicfootball,
  [SPORTS_PROVIDER_ID.GAELIC_HURLING]: gaelichurling,
  [SPORTS_PROVIDER_ID.KABADDI]: kabbadi,
};
