import React from 'react';
import { Box, Typography } from '@mui/material';
import useEmblaCarousel from 'embla-carousel-react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import StarStrokeIcon from '../../../../assets/icons/Star-Stroke';
import CircleCheckIcon from '../../../../assets/icons/Circle-Check';
import vipPageTextContent from '../../constant';

const RankingTabContent = ({ category }) => {
  const rankingItems = category
    ? vipPageTextContent.vipRankingContent.rankingItems.filter((item) => item?.category === category)
    : vipPageTextContent.vipRankingContent.rankingItems;

  // console.log("rankingItems",{rankingItems, category})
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

  return (
    <Box className="embla">
      <Box className="embla__viewport" ref={emblaRef}>
        <Box className="embla__container">
          {rankingItems?.map((item, index) => (
            <Box className="embla__slide" key={index}>
              <Box className="vip-card-box">
                <Box className="ranking-icon-box">
                  <Box className="icon-box">
                    <StarStrokeIcon />
                  </Box>
                  <Box className="horizontal-line" />
                </Box>

                <Box className="vip-card">
                  <Typography className="label-text">{item.labelText}</Typography>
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
