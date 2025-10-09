import React from 'react';
import { useTranslation } from 'react-i18next';
// import { useSelector } from 'react-redux';
import { Box, Typography } from '@mui/material';
import useEmblaCarousel from 'embla-carousel-react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
// import StarStrokeIcon from '../../../../assets/icons/Star-Stroke';
import CircleCheckIcon from '../../../../assets/icons/Circle-Check';
import getVipPageTextContent from '../../constant';
import useVip from '../../hooks/useVip';

const RankingTabContent = ({ category, vipSubCategories, vipCategories }) => {
  // eslint-disable-next-line no-unused-vars
  const { i18n } = useTranslation(); // This will make component re-render on language change
  const vipPageTextContent = getVipPageTextContent();
  const { imgPath } = vipPageTextContent;
  const { rankingItems } = vipPageTextContent.vipRankingContent;
  const { formatCurrency } = useVip();

  const formattedItems = vipSubCategories?.map((item) => {
    const match = rankingItems.find((level) => level.labelText === item.name);
    const itemcategory = vipCategories?.find((cat) => cat.id === item.vipId)?.name;
    return {
      labelText: item.name,
      amountText: formatCurrency(Number(item.minWagerAmount)) || '0.00',
      paraText: 'Wager amount',
      listItems: match?.listItems || [], // use listItems from constant
      category: itemcategory,
      // firstTimeClaim: item.levelRank === 1 && item.vipLevel === 1,
      level: item?.levelRank || 1,
    };
  });

  // const subcategoryItems = category
  //   ? isLoggedIn
  //     ? formattedItems.filter((item) => item?.category.toLowerCase() === category)
  //     : rankingItems.filter((item) => item?.category.toLowerCase() === category)
  //   : isLoggedIn
  //     ? formattedItems
  //     : rankingItems;
  const subcategoryItems = category
    ? formattedItems.filter((item) => category.includes(item?.category.toLowerCase()))
    : formattedItems;

  const wheelGesturePlugin = WheelGesturesPlugin({
    forceWheelAxis: 'x',
  });

  const [emblaRef] = useEmblaCarousel(
    {
      slidesToScroll: 'auto',
      align: 'start',
      loop: false,
    },
    [wheelGesturePlugin]
  );

  return subcategoryItems?.length === 1 && subcategoryItems[0].level >= 23 ? (
    <Box className="vip-card-box">
      {subcategoryItems?.map((item, index) => (
        <Box className={`single-vip-card ${item.category?.toLowerCase()}-card`} key={index}>
          <Box className="list-text-box">
            <Box className="label-wrap">
              {/* <Box className="icon-box"> */}
              {/* <LevelOneIcon /> */}
              {/* <IconComponent /> */}
              {/* </Box> */}
              <Typography className="label-text">{item.labelText}</Typography>
            </Box>
            <Typography className="amount-text">{item.amountText}</Typography>
            <Typography className="para-text">{item.paraText}</Typography>
            <Box className="list-items">
              {item.listItems.map((listItem, i) => (
                <Typography key={i} className="list-text">
                  <CircleCheckIcon key={`single-card-${index}-${i}-${i18n.language}`} />
                  {listItem}
                </Typography>
              ))}
            </Box>
          </Box>

          <Box className="extra-content-box">
            <Box className="img-box">
              <img src={`${imgPath}vip-real-life-rewards-img.webp`} alt="Img" />
            </Box>

            <Box className="text-box">
              <Typography className="title-text">Real Life prizes</Typography>
              <Typography className="subtitle-text">Bet Big. Win Real. Unlock luxury prizes with Betski.</Typography>
            </Box>
          </Box>
        </Box>
      ))}
    </Box>
  ) : (
    <Box className="embla">
      <Box className="embla__viewport" ref={emblaRef}>
        <Box className="embla__container">
          {subcategoryItems?.map((item, index) => (
            <Box className="embla__slide" key={index}>
              <Box className="vip-card-box">
                <Box className={`vip-card ${item.category?.toLowerCase()}-card`}>
                  <Box className="label-wrap">
                    {/* <Box className="icon-box"> */}
                    {/* <LevelOneIcon /> */}
                    {/* <IconComponent /> */}
                    {/* </Box> */}
                    <Typography className="label-text">{item.labelText}</Typography>
                  </Box>
                  <Typography className="amount-text">{item.amountText}</Typography>
                  <Typography className="para-text">{item.paraText}</Typography>
                  <Box className="list-items">
                    {item.listItems.map((listItem, i) => (
                      <Typography key={i} className="list-text">
                        <CircleCheckIcon key={`carousel-card-${index}-${i}-${i18n.language}`} />
                        {listItem}
                      </Typography>
                    ))}
                  </Box>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default RankingTabContent;
