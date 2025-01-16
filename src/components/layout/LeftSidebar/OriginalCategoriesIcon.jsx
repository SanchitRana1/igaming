/* eslint-disable array-bracket-spacing */
/* eslint-disable no-restricted-syntax */
import React from 'react';
import { SvgIcon } from '@mui/material';
import {
  AffiliateIcon,
  BlackjackIcon,
  BonusesIcon,
  CardsIcon,
  ChallengesIcon,
  CoinflipIcon,
  ConciergeIcon,
  CrashIcon,
  LiveSupportIcon,
  NFTIcon,
  OriginalsIcon,
  PLOIcon,
  PlinkoIcon,
  PromotionsIcon,
  RacesIcon,
  RecentsIcon,
  ResponsibleGamblingIcon,
  RollercoasterIcon,
  RouletteIcon,
  TrophyIcon,
  VIPIcon,
} from '../../../assets/icons';

const OriginalCategoriesIcon = ({ categoryName }) => {
  const icons = {
    AffiliateIcon,
    BlackjackIcon,
    BonusesIcon,
    CardsIcon,
    ChallengesIcon,
    CoinflipIcon,
    ConciergeIcon,
    CrashIcon,
    LiveSupportIcon,
    NFTIcon,
    OriginalsIcon,
    PLOIcon,
    PlinkoIcon,
    PromotionsIcon,
    RacesIcon,
    RecentsIcon,
    ResponsibleGamblingIcon,
    RollercoasterIcon,
    RouletteIcon,
    TrophyIcon,
    VIPIcon,
  };
  const getIconByName = (name) => {
    for (const [key, Icon] of Object.entries(icons)) {
      if (key.toLowerCase().includes(name.toLowerCase())) {
        return Icon;
      }
    }
    return null;
  };
  const IconComponent = categoryName ? getIconByName(categoryName) : null;
  return (
    <SvgIcon component="div" className="icon-box">
      {IconComponent ? <IconComponent /> : <VIPIcon />}
    </SvgIcon>
  );
};

export default OriginalCategoriesIcon;
