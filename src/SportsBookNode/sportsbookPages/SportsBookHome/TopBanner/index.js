/* eslint-disable react/jsx-props-no-spreading */
/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useEffect, useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { Grid, Skeleton } from '@mui/material';
// import { useTranslation } from 'react-i18next';
// import Slider from "react-slick";
import { isMobile } from 'react-device-detect';
import { useParams, useLocation } from 'react-router-dom';
// import { createSelector } from '@reduxjs/toolkit';

// import TopSportsMob from "./TopSportsMob";
// import TopLeaguesMob from "./TopLeaguesMob";
import Slider from "react-slick";
import { KeyboardArrowLeft, KeyboardArrowRight } from "@mui/icons-material/index";
import { getSportsbookBannerStart } from '../../../../redux-saga/redux/banners/index';
import useStyles from "../SportsBookHome.styles";
import { SPORTBOOK_ROUTES } from "../../../utils/common/routes";

const SampleNextArrow = (props) => {
  const { className, style, onClick, icon, currentSlide, slideCount } = props;


  return (
    (currentSlide + (isMobile ? 1 : 2)) === slideCount ? null :
      <div
        className={className}
        style={{ ...style }}
        onClick={onClick}
      >{icon}</div>
  );
}

const SamplePrevArrow = (props) => {
  const { className, style, onClick, icon, currentSlide } = props;
  return (
    currentSlide === 0 ? null :
      <div
        className={className}
        style={{ ...style }}
        onClick={onClick}
      >{icon}</div>
  );
}

const TopBanner = () => {
  const dispatch = useDispatch()
  // const navigate = useNavigate();
  const params = useParams();
  const location = useLocation()
  const sportId = params?.sportId;
  const classes = useStyles();
  const [imageLoaded, setImageLoaded] = useState(false);

  // const { t } = useTranslation();
  const { sbBanners: banners, sbBannersLoading } = useSelector((state) => state.sportbook.banner);
  // const bannerSelector = createSelector(
  //   (state) => state.sportbook.topSponsoredEvent.lobbyBannerList,
  //   (lobbyBannerList) => lobbyBannerList?.[2]
  // );
  // const lobbyBannerList = useSelector(bannerSelector);

  useEffect(() => {

    dispatch(
      getSportsbookBannerStart({ pageType: 2 })
    );

  }, []);
  const isHomeOrLiveOrScheduleOrFav =
    sportId === 'live' ||
    sportId === 'home' ||
    sportId === 'schedule' ||
    location.pathname === SPORTBOOK_ROUTES.FAVOURITES;


  // const isHomepage = sportId === "home";

  // const isSchedule = sportId === "schedule";

  // const handleSportClick = (sport) => {
  //   navigate(SPORTBOOK_ROUTES.HOME + sport?.sportId);
  // };

  const settings = {
    // pauseOnFocus: !isMobile,
    // pauseOnHover: !isMobile,
    // swipeToSlide: false,
    // slidesToShow: lobbyBannerList?.length >= 8 ? 8 : lobbyBannerList?.length,
    // infinite: false,
    // className: classes.sliderwrap,
    // arrows: false,
    // autoplay: !isMobile,
    // autoplaySpeed: !isMobile && 2000,
    lazyLoad: false,
    infinite: true,
    slidesToShow: 2,
    slidesToScroll: 1,
    // autoplay: true,
    autoplaySpeed: 2000,
    nextArrow: !imageLoaded ? "" : <SampleNextArrow  icon={<KeyboardArrowRight style={{ fill: "#fff" }} />} /> ,
    prevArrow: !imageLoaded ? "" :<SamplePrevArrow icon={<KeyboardArrowLeft style={{ fill: "#fff" }} />} />,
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
          autoplay: false,
          infinite: false
        }
      }
    ]
  };


  const sportsImgages = [
    { sportsImageUrl: "/images/sportsBanner1.jpg" },
    { sportsImageUrl: "/images/sportsBanner2.jpg" },
  ]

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

      {!!banners?.length   &&
        <Grid  className={`${classes.sportsBanner} ${!imageLoaded && classes.imagLoadHeight} ${isHomeOrLiveOrScheduleOrFav && classes.sportsBookHome}`}>
          <Slider {...settings}>
            {(banners || sportsImgages)?.map((data) => (
              <span role="button"
                onClick={() => data.redirect_url && window.open(data.redirect_url)}>
                <img
                  src={`${data?.image_url}`}
                  alt="Sports Banner"
                  className='cursor-pointer'
                  style={{ display: imageLoaded ? 'block' : 'none' }}
                  onLoad={() => setImageLoaded(true)} 
                />
              </span>
            ))}
          </Slider>
        </Grid>
        //         :
        // <Grid className={`${classes.sportsBan88ner} ${isHomeOrLiveOrScheduleOrFav && classes.sportsBookHome}`}>
        // <Slider {...settings}>
        //   {sportsImgages?.map((data) => (
        //     <span role="button"
        //       onClick={() => data.redirect_url && window.open(data.redirect_url)}>
        //       <img
        //         src={`${data?.sportsImageUrl}`}
        //         alt="Sports Banner"
        //         className={classes.staticImage}
        //       />
        //     </span>
        //   ))}
        // </Slider>
        // </Grid>
      }


      {((sbBannersLoading && !banners?.length && !imageLoaded)  ||   !imageLoaded) && <Grid className={classes.skeletonWrap}>
{  Array.from({ length: SekeltonNum }).map((item, i) => {
              return (
                <Skeleton
                  variant="rounded"
                  className={classes.skeletonBanner}
                  key={i}
                >
                  { !isMobile ? <img
                  src="/images/sportsBannerOne.webp"
                  style={{ opacity: '0' }}
                /> :
                <img
                   src="/images/sportsBannerOne.webp"
                  style={{ opacity: '0' }}
                />}
                </Skeleton>
              );
            })}            
            </Grid>}





    </>
  );
};

export default TopBanner;
