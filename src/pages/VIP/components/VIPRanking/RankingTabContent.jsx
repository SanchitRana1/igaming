import React from 'react';
import { useSelector } from 'react-redux';
import { Box, Typography } from '@mui/material';
import useEmblaCarousel from 'embla-carousel-react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
// import StarStrokeIcon from '../../../../assets/icons/Star-Stroke';
import CircleCheckIcon from '../../../../assets/icons/Circle-Check';
import vipPageTextContent from '../../constant';
import LevelOneIcon from '../../../../assets/icons/Level-One';
import LevelTwoIcon from '../../../../assets/icons/Level-Two';
import LevelThreeIcon from '../../../../assets/icons/Level-Three';
import LevelFourIcon from '../../../../assets/icons/Level-Four';
import LevelFiveIcon from '../../../../assets/icons/Level-Five';
import LevelSixIcon from '../../../../assets/icons/Level-Six';

const RankingTabContent = ({ category, vipSubCategories }) => {
  const { imgPath } = vipPageTextContent;
  const { rankingItems } = vipPageTextContent.vipRankingContent;
  const { isLoggedIn } = useSelector((state) => state.auth);

  function getCategory(name) {
    return name.split(' ')[0];
  }

  const getIcon = (level) => {
    const icons = {
      1: LevelOneIcon,
      2: LevelTwoIcon,
      3: LevelThreeIcon,
      4: LevelFourIcon,
      5: LevelFiveIcon,
      6: LevelSixIcon,
    };

    return icons[level] || LevelOneIcon; // Default to LevelOneIcon if level is out of range
  };
  // console.log("vipSubCategories",vipSubCategories)
  const formattedItems = vipSubCategories
    // ?.sort((a, b) => Number(a.id) - Number(b.id))
    ?.map((item) => {
      const match = rankingItems.find((level) => level.labelText === item.name);
      return {
        labelText: item.name,
        amountText: `$ ${Number(item.minWagerAmount)} USD`,
        paraText: 'Wager amount',
        listItems: match?.listItems || [], // use listItems from constant
        category: getCategory(item.name),
        firstTimeClaim: item.levelRank === 1 && item.vipLevel === 1, // optional
        level: match.level || 1,
      };
    });
  console.log(formattedItems);

  // const subcategoryItems = category
  //   ? rankingItems.filter((item) => item?.category.toLowerCase() === category)
  //   : rankingItems;

  const subcategoryItems = category
    ? isLoggedIn
      ? formattedItems.filter((item) => item?.category.toLowerCase() === category)
      : rankingItems.filter((item) => item?.category.toLowerCase() === category)
    : isLoggedIn
      ? formattedItems
      : rankingItems;
  // const subcategoryItems = category
  //   ? formattedItems.filter((item) => item?.category.toLowerCase() === category)
  //   : formattedItems;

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
  return subcategoryItems?.length === 1 && subcategoryItems[0]?.single === true ? (
    <Box className="vip-card-box">
      {subcategoryItems?.map((item, index) => {
        const IconComponent = getIcon(item.level || 1); // ✅ Dynamic icon
        return (
          <Box className={`single-vip-card ${item.category?.toLowerCase()}-card`} key={index}>
            <Box className="list-text-box">
              <Box className="label-wrap">
                <Box className="icon-box">
                  {/* <LevelOneIcon /> */}
                  <IconComponent />
                </Box>
                <Typography className="label-text">{item.labelText}</Typography>
              </Box>
              <Typography className="amount-text">{item.amountText}</Typography>
              <Typography className="para-text">{item.paraText}</Typography>
              <Box className="list-items">
                {item.listItems.map((listItem, i) => (
                  <Typography key={i} className="list-text">
                    <CircleCheckIcon />
                    {listItem}
                  </Typography>
                ))}
              </Box>
            </Box>

            <Box className="extra-content-box">
              <Box className="img-box">
                <img src={`${imgPath}/vip-real-life-rewards-img.webp`} alt="Img" />
              </Box>

              <Box className="text-box">
                <Typography className="title-text">Prize Title Text</Typography>
                <Typography className="subtitle-text">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                </Typography>
              </Box>
            </Box>
          </Box>
        );
      })}
    </Box>
  ) : (
    <Box className="embla">
      <Box className="embla__viewport" ref={emblaRef}>
        <Box className="embla__container">
          {subcategoryItems?.map((item, index) => {
            const IconComponent = getIcon(item.level || 1); // ✅ Dynamic icon
            return (
              <Box className="embla__slide" key={index}>
                <Box className="vip-card-box">
                  <Box className={`vip-card ${item.category?.toLowerCase()}-card`}>
                    <Box className="label-wrap">
                      <Box className="icon-box">
                        {/* <LevelOneIcon /> */}
                        <IconComponent />
                      </Box>
                      <Typography className="label-text">{item.labelText}</Typography>
                    </Box>
                    <Typography className="amount-text">{item.amountText}</Typography>
                    <Typography className="para-text">{item.paraText}</Typography>
                    <Box className="list-items">
                      {item.listItems.map((listItem, i) => (
                        <Typography key={i} className="list-text">
                          <CircleCheckIcon />
                          {listItem}
                        </Typography>
                      ))}
                    </Box>
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
};

export default RankingTabContent;
