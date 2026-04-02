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
  const { t, i18n } = useTranslation();
  const vipPageTextContent = getVipPageTextContent();
  const { imgPath } = vipPageTextContent;
  const { rankingItems } = vipPageTextContent.vipRankingContent;
  const { formatCurrency } = useVip();
  const categoryLevelMap = {};
  if (vipSubCategories && vipCategories) {
    const groups = {};
    vipSubCategories.forEach((item) => {
      const catId = item.vipId;
      if (!groups[catId]) groups[catId] = [];
      groups[catId].push(item);
    });

    Object.values(groups).forEach((group) => {
      group.sort((a, b) => (a.levelRank || 0) - (b.levelRank || 0));
      group.forEach((item, index) => {
        categoryLevelMap[item.id || item.levelRank] = index + 1;
      });
    });
  }

  const formattedItems = vipSubCategories?.map((item) => {
    const itemcategory = vipCategories?.find((cat) => cat.id === item.vipId)?.name;
    const itemLevel = categoryLevelMap[item.id || item.levelRank] || 1;
    const match = rankingItems.find((level) => level.category === itemcategory && level.level === itemLevel);
    return {
      labelText: item.name,
      amountText: formatCurrency(Number(item.minWagerAmount)) || '0.00',
      paraText: t('wagerAmount'),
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
              <Typography className="title-text">{t('realLifePrizes')}</Typography>
              <Typography className="subtitle-text">{t('betBigWinRealDescription')}</Typography>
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
