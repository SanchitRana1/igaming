/* eslint-disable react/jsx-no-useless-fragment */
/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useEffect, useState } from 'react';

// import { useDispatch, useSelector } from 'react-redux';
import { Grid, CircularProgress, Skeleton } from '@mui/material';
// import { useTranslation } from 'react-i18next';
// import Slider from "react-slick";
import { isMobile , isMobileOnly } from 'react-device-detect';
// import { useNavigate, useParams } from 'react-router-dom';
// import { createSelector } from '@reduxjs/toolkit';

// import TopSportsMob from "./TopSportsMob";
// import TopLeaguesMob from "./TopLeaguesMob";
import Slider from "react-slick";
import { KeyboardArrowLeft, KeyboardArrowRight } from "@mui/icons-material/index";
import { useDispatch, useSelector } from 'react-redux';
import { getBannerStart } from '../../../../../../redux-saga/redux/banners/index';
import useStyles from "../../../../../../SportsBookNode/sportsbookPages/SportsBookHome/SportsBookHome.styles";
// import { SPORTBOOK_ROUTES } from "../../../utils/common/routes";
// import Banner from "./Banner";

// import "slick-carousel/slick/slick-theme.css";
// import "slick-carousel/slick/slick.css";

const SampleNextArrow = (props) => {
  const { className, style, onClick, icon, currentSlide, slideCount } = props;
  return (
    currentSlide === slideCount - 2 ? null : <div
      className={className}
      style={{ ...style, display: "block" }}
      onClick={onClick}
    >
      {icon}
    </div>
  );
}

const SamplePrevArrow = (props) => {
  const { className, style, onClick, icon, currentSlide } = props;
  return (
    currentSlide === 0 ? null : <div
      className={className}
      style={{ ...style, display: "block" }}
      onClick={onClick}
    >{icon}</div>
  );
}
const CasinoTopBanner = () => {

  //   const navigate = useNavigate();
  //   const params = useParams();
  //   const sportId = params?.sportId;
  const classes = useStyles();
  //   const { t } = useTranslation();
  const dispatch = useDispatch();
  const { banners, loading } = useSelector((state) => state.sportbook.banner);
  const [imageLoaded, setImageLoaded] = useState(false);


  useEffect(() => {

    dispatch(
      getBannerStart({ pageType: 1 })
    );

  }, []);

  const settings = {
    // pauseOnFocus: !isMobile,
    // pauseOnHover: !isMobile,
    // swipeToSlide: false,
    // slidesToShow: lobbyBannerList?.length >= 8 ? 8 : lobbyBannerList?.length,
    // infinite: false,
    // className: classes.sliderwrap,
    // arrows: true,
    // autoplay: !isMobile,
    // autoplaySpeed: !isMobile && 2000,
    // speed: 500,
    // slidesToScroll: 5,
    // initialSlide: 0,
    lazyLoad: false,
    // dots: true,
    infinite: true,
    slidesToShow: 2,
    slidesToScroll: 1,
    // autoplay: true,
    autoplaySpeed: 2000,
    nextArrow: <SampleNextArrow icon={<KeyboardArrowRight style={{ fill: "#fff" }} />} />,
    prevArrow: <SamplePrevArrow icon={<KeyboardArrowLeft style={{ fill: "#fff" }} />} />,
    responsive: [
      {
        breakpoint: 1900,
        settings: {
          slidesToShow: 2,
          infinite: false,
          slidesToScroll: 2
        }
      },
      {
        breakpoint: 1500,
        settings: {
          slidesToShow: 2,
          infinite: false,
          slidesToScroll: 2
        }
      },
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          infinite: false
        }
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          infinite: false
        }
      },
      {
        breakpoint: 900,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: false
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: false
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: false
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1.02,
          slidesToScroll: 1.02,
          infinite: true,
          autoplay: false,
        }
      }
    ]
  };


  // const casinoImgages = [
  //   { casinoImageUrl: "/images/staticCasinoImage1.png" },
  //   { casinoImageUrl: "/images/staticCasinoImage2.png" },
  //   { casinoImageUrl: "/images/staticCasinoImage3.png" },
  //   { casinoImageUrl: "/images/staticCasinoImage4.png" },
  // ]

  const SekeltonNum = isMobile ? 1 : 2

  return (
    <>


      {/* Changes Required */}

      {/* <Grid className={classes.sportsContentTopBtnWrapWeb}>
        <Grid className={classes.sportsContentTopBtn}>
          <Grid className={classes.sportsContentLeft}>
            <Button
              className={`${classes.bannerbtn} ${isHomepage && classes.bannerBtnActive
                }`}
              variant="contained"
              onClick={() =>
                handleSportClick({
                  sportId: "home",
                  selectedSportName: "",
                  selectedSportImg: ""
                })
              }
            >
              <img
                src={`/images/sportsbook/${isHomepage ? "star-Y.svg" : "star-W.svg"
                  }`}
                alt="Star Icon"
              />
              <span>{t("SB_HOME.HIGHLITE")}</span>
            </Button>

            <Button
              className={`${classes.bannerbtn} ${isSchedule && classes.bannerBtnActive
                }`}
              variant="contained"
              onClick={() =>
                handleSportClick({
                  sportId: "schedule",
                  selectedSportName: "",
                  selectedSportImg: ""
                })
              }
            >
              <img
                src={`/images/sportsbook/${isSchedule ? "date-icon-Y.svg" : "date-icon-W.svg"
                  }`}
                alt="Star Icon"
              />
              <span>{t("SB_HOME.SCHEDULE")}</span>
            </Button>
          </Grid>
        </Grid>
      </Grid> */}
      {!!banners?.length &&
        <Grid className={`${classes.sportsBanner} ${!imageLoaded && classes.imagLoadHeight}`}>
          <Slider {...settings}>
            {banners?.map((data) => (
              <span role="button"
                onClick={() => data.redirect_url && window.open(data.redirect_url)}>
                <img
                  src={`${data?.image_url}`}
                  alt="Sports Banner"
                  className='cursor-pointer'
                  onLoad={() => setImageLoaded(true)} 
                  style={{ display: imageLoaded ? 'block' : 'none' }}
                />
              </span>
            ))}
          </Slider>
        </Grid >
         } 


{/* < ----------------------------------static Banner are commented ----------------------------------------> */}

       {/* { banners?.length === 0 && !loading && <Grid className={classes.sportsBanner}>
          <Slider {...settings}>
            {casinoImgages?.map((data) => (
              <span role="button"
                onClick={() => data.redirect_url && window.open(data.redirect_url)}>
                <img
                  src={`${data?.casinoImageUrl}`}
                  alt="Sports Banner"
                  className='cursor-pointer'
                />
              </span>
            ))}
          </Slider>
        </Grid >} */}


{/* < ----------------------------------static Banner are commented ----------------------------------------> */}

      <Grid className={classes.skeletonWrap}>
{((loading && !banners?.length && !imageLoaded ) || !imageLoaded) &&  Array.from({ length : SekeltonNum }).map((item, i) => (
                <Skeleton
                  variant="rounded"
                  className={classes.skeletonBanner}
                  key={i}
                >
                { !isMobile ? <img
                  src="/images/MobileBanner.webp"
                  style={{ opacity: '0' }}
                /> :
                <img
                  src="/images/MobileBanner.webp"
                  style={{ opacity: '0' }}
                />}
                </Skeleton>
              ))}
            </Grid>

      {/* {bannerloading ? (
            Array.from({ length: 2 }).map((item, i) => {
              return (
                <Skeleton
                  variant="rounded"
                  className={classes.skeleton}
                  key={i}
                />
              );
            })
          ) : <img
              src="/images/sportsbook/zadiebanner.jpg"
              alt="Sports Banner"
            />

          lobbyBannerList?.length === 0 || bannererror ? (
            <img
              src="/images/sportsbook/zadiebanner.jpg"
              alt="Sports Banner"
            />
          ) : (
            lobbyBannerList?.map((item) => {
              return <Banner key={item.mobile_image_url} item={item} />;
            })
          )

          } */}
    </>
  );
};

export default CasinoTopBanner;
