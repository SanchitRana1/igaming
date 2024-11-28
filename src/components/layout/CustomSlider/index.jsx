import React from 'react';
import Slider from 'react-slick';
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import {
  KeyboardArrowLeft,
  KeyboardArrowRight,
} from '@mui/icons-material/index';
import { Typography, CircularProgress , Skeleton , Box , Grid} from '@mui/material/index';
import useStyle from './CustomSlider.style';
import CasinoGameCard from '../../../pages/Casino/components/Lobby/Components/CasinoGameCard/index';
import { isMobileOnly } from 'react-device-detect';

const SampleNextArrow = (props) => {
  // eslint-disable-next-line no-unused-vars
  const { className, style, onClick, icon, currentSlide, slideCount } = props;
  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    <div className={className} style={{ ...style }} onClick={onClick}>
      {icon}
    </div>
  );
};

const SamplePrevArrow = (props) => {
  // eslint-disable-next-line no-unused-vars
  const { className, style, onClick, icon, currentSlide, } = props;
  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    <div className={className} style={{ ...style }} onClick={onClick}>
      {icon}
    </div>
  );
};



const CustomSlider = ({ name, games, handleFavouriteGame, casinoGamesLoading }) => {
  const navigate = useNavigate();
  const classes = useStyle();

  const settings = {
    infinite: false,
    slidesToShow: 6,
    slidesToScroll: 6,
    // autoplay: true,
    autoplaySpeed: 2000,
    initialSlide: 0,
    // variableWidth: true,
    // className: "slider variable-width",
    dots: true,
    nextArrow: (
      <SampleNextArrow icon={<KeyboardArrowRight style={{ fill: '#fff' }} />} />
    ),
    prevArrow: (
      <SamplePrevArrow icon={<KeyboardArrowLeft style={{ fill: '#fff' }} />} />
    ),
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 5,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 5,
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 3,
          infinite: false,
          slidesToScroll: 1
        }
      }
    ]
  };

  const skeletons = isMobileOnly ? Array(3).fill(null) : Array(6).fill(null);


  const handleViewAll = () => {
    navigate(`/casino/view-all/${name?.GameCategory?.gameCategoryId || 1}`)
  }

  return (
    <div className={classes.CustomSliderContainer}>
      <div className={classes.slotWrapper}>
      <img src="/images/outputSlotImage.png" alt="slot" height={20} width={20} />
      <Typography className={classes.gameCategoryName}>{name?.GameCategory?.name?.en || 'Slots'}</Typography>
      {/* <Typography className={classes.gameCategoryName}>test</Typography> */}
      </div>
      <div className="slider-container">
        {casinoGamesLoading && !games?.length
          ? 
          <Grid >
          <Slider {...settings} arrows={false}>
            {skeletons.map((_, index) => (
                <Box className={classes.skeletonParent}>
                  <img
                    Src={"/images/defaultImage .jpg"}
                    className={classes.skeletonStyle}
                  />
                  <Skeleton
                    variant="rectangular"
                    className={classes.skeleton}
                  />
                </Box>
              ))}
          </Slider>
        </Grid>
          :
          <Slider {...settings}>

            {games?.map((game) => (
              <div key={uuidv4()} className="">
                <div className="theme-card-wrap">
                  <div className="theme-card">
                    <CasinoGameCard
                      game={game}
                      handleFavouriteGame={handleFavouriteGame}
                    />
                  </div>
                </div>
              </div>
            ))}
            {games?.length > 6 && !casinoGamesLoading && <div onClick={handleViewAll} className='see-all-card-container cursor-pointer' >
              <div  className='see-all-card'>
                <img src="/images/sportsbook/seeAllImgage.png" alt="Sports Banner" />
              </div> 
             <span>See All</span>
            </div>}
          </Slider>}
      </div>
    </div>
    
  );
};

export default CustomSlider;
