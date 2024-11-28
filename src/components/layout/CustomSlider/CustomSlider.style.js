import { makeStyles } from '@mui/styles/index';

export default makeStyles((theme) => ({
  CustomSliderContainer: {
    '& p': {
      marginBottom: '.7rem',
	  color: '#fff',
    },
    margin: '2rem .5rem',
    '& .slider-container': {
      '& .theme-card-wrap': {
        position: 'relative',

        '& .theme-card': {
          padding: '0',
          background: '#0f212e',
          borderRadius: '.938rem',
          overflow: 'hidden',
          '@media (max-width: 767px)': { borderRadius: '.38rem' },

          '& .casino-img-wrap': {
			width: '100%',
			borderRadius: '8px',
			marginTop: '0',
			cursor: 'pointer',
			// background: '#0f212e',
			background: `linear-gradient(120deg,
				var(--skeleton-base-color) 30%,
				var(--skeleton-shine-color) 38%,
				var(--skeleton-shine-color) 40%,
				var(--skeleton-base-color) 48%)`,
			backgroundSize: '200% 200%',
			animation: 'skeleton-glitter 2s infinite',

            '& img': {
              // position: absolute;
              // top: 0px;
              // left: 0px;
              width: '100%',
              height: '100%',
              borderRadius: '8px',
              filter: 'contrast(100%) saturate(1.2)',
              cursor: 'pointer',
            },

            '& .card-overlay': {
              position: 'absolute',
              background: 'var(--overlayBg)',
              height: '100%',
              width: '100%',
              inset: '0',
              opacity: '0',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: '8px',
              color: 'var(--white)',
              transition: '0.2s ease-in-out',
              overflow: 'hidden',

              '& h4': {
                fontSize: '.875rem',
                margin: '0',
                textTransform: 'uppercase',
                fontFamily: "'Rubik', sans-serif",
                fontWeight: 700,
                marginBottom: '.313rem',

                '@media (max-width: 1199px)': {
                  fontSize: '.675rem',
                  textAlign: 'center',
                },

                '@media (max-width: 1199px)': { fontSize: '.875rem' },
              },

              '& p': {
                fontSize: '.75rem',
                margin: '0',
                fontWeight: 400,
                marginBottom: '.313rem',
              },
            },
          },

					// ' & .card-overlay:hover': {
					// 	display: 'flex !important',
					// 	transition: 'all 0.2s ease-in-out 0.2s',
					// 	transform: 'translateY(-0.5rem)',
					// 	overflow: 'visible',
					// 	top: '110%',
					// },
				},
				'&:hover': {
					'& .theme-card .casino-img-wrap .card-overlay': {
						opacity: '1',
					},
				},
			},
            "& .see-all-card-container":{
                position:"relative",
                "& span":{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    cursor:"pointer",
					color:"#fff",

        },
        "& .see-all-card": {
          filter: "brightness(0.3)",
          "& img": {
            height: "100%",			
               width: "100%",
    borderRadius: "8px",
    filter: "contrast(100%) saturate(1.2)",
    cursor: "pointer"


          }
        },

            },
			"& .theme-card-wrap:hover":{
			//     opacity: '0',
			//     display: 'flex !important',
				transition: 'transform 0.3s ease-in-out',
				transform: 'translateY(-0.5rem)',
			//     overflow: 'visible',
			//     top: '110%',
			},

			'& .image-container': {
				position: 'relative',
				overflow: 'hidden',
			},
			'& .image-container img': {
				transition: 'filter 0.3s ease',
			},
			'& .image-container:hover img': { filter: 'brightness(.3)' },
			'& .play-button': {
				position: 'absolute',
				top: '50%',
				left: '50%',
				transform: 'translate(-50%, -50%)',
				// backgroundColor: "rgba(0, 0, 0, 0.5)",
				background: 'transparent',
				color: 'white',
				border: 'none',
				padding: '3px 1px',
				borderRadius: '8px',
				cursor: 'pointer',
				fontSize: '24px',
				display: 'none',
			},
			'& .image-container:hover .play-button': { display: 'block' },
		},
		'& .slick-slide' :{
height:"auto"
		}, 
'& .slick-slide div' : {
 height:"100%"
},
		'& .slick-slider': {
			width: ' calc(100% + 20px)',
			margin: '0 0 0 -10px',
			display: 'flex',
			alignItems: 'center',
			"& .slick-arrow:before":{
                display:"none",
				height:"auto"
            },
			// "&:last-child":{
			//     filter: "brightness(.3)",
			// },
			//         "& .slick-slide:not(.slick-current)": {
			//     opacity: 0.4,
			//     transition: "opacity 0.5s ease"
			// },
			// "& .slick-slide.slick-current": { opacity: 1 },
			// '& .slick-arrow': {
			// 	//   display: 'none !important',
			// 	'&::before': {
			// 		display: 'none',
			// 	},
			// },
			'& .slick-list': {
				
				"& .slick-track":{
                    gap:".5rem !important",
                    display:"flex",
					padding:"1rem 0rem 0rem 0rem"
                },
				// width: '100%',
				// overflowX: "auto",
				// scrollSnapType: "x mandatory",
				// scrollBehavior: "smooth",
				maskImage:
					'linear-gradient(90deg, #000 calc(100% - 128px), transparent)',
				'&::-webkit-scrollbar': {
        			display: 'none',
      			},
	  				scrollbarWidth: 'none',
			},
			
			'& .slick-prev': {
				position: 'absolute',
				right: '54px  !important',
				left: 'auto !important',
				width: 'auto',
				height: 'auto',
				top: '-45px',
				zIndex: '1',
				cursor: 'pointer',
				padding: '0rem .5rem',
				borderBottomLeftRadius: '5rem',
				borderTopLeftRadius: '5rem',
				border: '1px solid #8a90a2',
				//   display: 'none',
			},
			'& .slick-prev:hover':{
				background:'#121418'
			},
			'& .slick-next:hover':{
				background:'#121418'
			},
			'& .slick-next': {
				top: '-45px',
				cursor: 'pointer',
				right: '0px !important',
				width: 'auto',
				height: 'auto',
				zIndex: 1,
				position: 'absolute',
				padding: '0rem .5rem',
				borderBottomRightRadius: '5rem',
				borderTopRightRadius: '5rem',
				border: '1px solid #8a90a2',
				//   display: 'none',
			},
		},

    //   '& .slick-slider:hover': {
    //     '& .slick-next': {
    //       display: 'block !important',
    //       right: "-14px !important"
    //     },
    //     ' & .slick-prev': {
    //       display: 'block !important',
    //       left: "-14px !important"
    //     },
    //   },
  },
  gameCategoryName: {
    textTransform: 'capitalize',
		fontWeight:"500 !important",
		fontSize:"1rem !important",
  },
  slotWrapper:{
	display:"flex",
	gap:"5px",
	marginBottom:"0.625rem",
	minHeight:"20px"
  },
  skeletonParent: {
    position: "relative",
    width: "94.3% !important",
    margin: "0 auto",
    padding: "16px",
	aspectRatio:"1/1",
    marginTop: "30px",
    // height: "17vh",
    [theme.breakpoints.down("sm")]: {
    //   height: "13.5vh",
    },
  },
  skeleton: {
    height: "100% !important",
    position: "absolute !important",
    top: 0,
    left: 0,
    display: "inline-block !important",
    zIndex: 999,
    width: "100% !important",
    borderRadius: "10px !important",
  },
  skeletonStyle: {
    height: "100%",
    width: "100%",
    opacity: 0,
  },
}));
