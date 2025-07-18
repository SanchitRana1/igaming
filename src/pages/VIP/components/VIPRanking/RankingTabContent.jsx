import React from 'react';
import { Box, Typography } from '@mui/material';
import useEmblaCarousel from 'embla-carousel-react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
// import StarStrokeIcon from '../../../../assets/icons/Star-Stroke';
import CircleCheckIcon from '../../../../assets/icons/Circle-Check';
import vipPageTextContent from '../../constant';
import LevelOneIcon from '../../../../assets/icons/Level-One';
// import LevelTwoIcon from '../../../../assets/icons/Level-Two';
// import LevelThreeIcon from '../../../../assets/icons/Level-Three';
// import LevelFourIcon from '../../../../assets/icons/Level-Four';
// import LevelFiveIcon from '../../../../assets/icons/Level-Five';
// import LevelSixIcon from '../../../../assets/icons/Level-Six';

const RankingTabContent = ({ category }) => {
  const imgPath = '/assets/images/stock-images';

  const rankingItems = category
    ? vipPageTextContent.vipRankingContent.rankingItems.filter((item) => item?.category.toLowerCase() === category)
    : vipPageTextContent.vipRankingContent.rankingItems;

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
  return rankingItems?.length === 1 && rankingItems[0]?.single === true ? (
    <Box className="vip-card-box">
      {rankingItems?.map((item, index) => (
        <Box className={`single-vip-card ${item.category?.toLowerCase()}-card`} key={index}>
          <Box className="list-text-box">
            <Box className="label-wrap">
              <Box className="icon-box">
                <LevelOneIcon />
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
      ))}
    </Box>
  ) : (
    <Box className="embla">
      <Box className="embla__viewport" ref={emblaRef}>
        <Box className="embla__container">
          {rankingItems?.map((item, index) => (
            <Box className="embla__slide" key={index}>
              <Box className="vip-card-box">
                <Box className={`vip-card ${item.category?.toLowerCase()}-card`}>
                  <Box className="label-wrap">
                    <Box className="icon-box">
                      <LevelOneIcon />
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
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default RankingTabContent;
