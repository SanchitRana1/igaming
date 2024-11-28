import styled from '@emotion/styled';
import { Box, Grid } from '@mui/material';
// import { homeBannerBg } from '@/assets/png';

export const StyledTournaments = styled(Box)(({ theme }) => ({
	width: '100%',
	minHeight: 'calc(100vh - 300px)',
	'& .tabs-heading': {
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'space-between',
		margin: theme.spacing(1, 0, 2),
		[theme.breakpoints.down('sm')]: {
			flexDirection: 'column',
		},
		'& .MuiTypography-body1': {
			display: 'flex',
			alignItems: 'center',
			fontSize: theme.spacing(1.4),
			color: '#ffffff',
			'& img': {
				marginRight: '10px',
			},
		},
		'& .tournament-heading-left': {
			display: 'flex',
			alignItems: 'center',
			gap: '10px',
			'& .MuiTypography-h4': {
				fontSize: theme.spacing(1.5),
			},
		},
		'& .tournament-heading-right': {
			display: 'flex',
			alignItems: 'center',
			gap: '10px',
			[theme.breakpoints.down('md')]: {
				marginTop: '1rem',
			},
			'& .MuiTypography-body1': {
				fontSize: '1rem',
			},
		},
		// '& .theme-tabs' :{
		//   maxWidth:'100%',
		//   marginRight:"32px",
		//   position:'relative',

		//   '& .MuiTabs-scroller' :{
		//     justifyContent:'flex-start',
		//     margin:'0',
		//   },
		//   '& .MuiTabs-flexContainer' :{
		//     marginBottom:'0',
		//     '& .MuiButtonBase-root' :{
		//       minWidth:"80px",
		//     }
		//   }
		// },
	},

	'& .tournament-banner': {
		width: '100%',
		borderRadius: '10px',
		position: 'relative',
		overflow: 'hidden',
		// backgroundImage: `url(${homeBannerBg.src})`,
		backgroundSize: '100% 100%',
		backgroundPosition: '50% 53%',
		minHeight: theme.spacing(25),
		justifyContent: 'center',
		display: 'flex',
		alignItems: 'center',
		margin: theme.spacing(1.5, 0),
		[theme.breakpoints.down('md')]: {
			alignItems: 'flex-start',
			backgroundSize: 'cover',
		},
		'& .banner-content': {
			textAlign: 'left',
			display: 'flex',
			alignItems: 'center',
			height: '100%',
			justifyContent: 'flex-start',
			padding: '1rem',
			[theme.breakpoints.down('lg')]: {
				justifyContent: 'center',
			},
			[theme.breakpoints.down('md')]: {
				flexDirection: 'column',
				paddingTop: '32px',
			},
			'& .MuiTypography-h4': {
				fontSize: theme.spacing(1.5),
				color: theme.palette.colors.activeNav,

				fontWeight: theme.typography.fontWeightMedium,

				[theme.breakpoints.down('md')]: {
					fontSize: '1rem',
				},
			},

			'& .MuiTypography-h1': {
				fontSize: '100px',
				lineHeight: '100px',
				color: '#ffffff',
				fontWeight: '400',
				[theme.breakpoints.down('xxl')]: {
					fontSize: '80px',
					lineHeight: '80px',
				},
				[theme.breakpoints.down('xl')]: {
					fontSize: '64px',
					lineHeight: '64px',
				},
				[theme.breakpoints.down('md')]: {
					fontSize: '40px',
					lineHeight: '40px',
				},
			},
			'& .MuiTypography-body1': {
				fontSize: '18px',
				color: theme.palette.colors.themeTextColor,
				marginTop: '1rem',
				fontWeight: 400,
				[theme.breakpoints.down('xl')]: {
					fontSize: '14px',
					margin: 0,
				},
				[theme.breakpoints.down('md')]: {
					fontSize: '14px',
				},
			},
			'& .tournament-banner-cta-section': {
				'& .tournament-banner-icons': {
					borderRadius: '100%',
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					marginRight: '1rem',
				},
				'& .tournament-banner-text': {
					background: theme.palette.colors.themeGradient,
					padding: '5px 32px 5px 5px',
					maxWidth: 'fit-content',
					minWidth: '300px',
					borderRadius: '30px',
					display: 'flex',
					alignItems: 'center',
					margin: '16px 0',
					position: 'relative',
					[theme.breakpoints.down('lg')]: {
						minWidth: '100%',
					},
					'&:before': {
						height: '10px',
						width: '10px',
						borderRadius: '100%',
						background: '#ffffff',
						content: "''",
						position: 'absolute',
						left: theme.spacing(-5),

						[theme.breakpoints.down('md')]: {
							left: theme.spacing(-2.5),
						},
						[theme.breakpoints.down('md')]: {
							display: 'none',
						},
					},
					'& .MuiTypography-body1': {
						fontSize: theme.spacing(1.1),
						fontWeight: '400',
						textTransform: 'capitalize',
						margin: '0',
						[theme.breakpoints.down('xlg')]: {
							fontSize: '14px',
						},
						[theme.breakpoints.down('lg')]: {
							fontSize: theme.spacing(0.75),
						},
					},
					'&:nth-of-type(2)': {
						marginLeft: '40px',
						[theme.breakpoints.down('md')]: {
							marginLeft: 0,
						},
					},
					'&:nth-of-type(3)': {
						marginLeft: '40px',
						[theme.breakpoints.down('md')]: {
							marginLeft: 0,
						},
					},
					'&:nth-of-type(1), &:nth-of-type(4)': {
						'&:before': {
							left: theme.spacing(-3.75),
							[theme.breakpoints.up('xxl')]: {
								left: theme.spacing(-4),
							},
						},
					},
				},
				[theme.breakpoints.down('md')]: {
					width: '80%',
				},
				[theme.breakpoints.down('sm')]: {
					width: '100%',
				},
			},
			'& .tournament-divider': {
				margin: theme.spacing(0, 2),

				[theme.breakpoints.down('md')]: {
					display: 'none',
				},
			},
			'& > .MuiGrid-root': {
				[theme.breakpoints.down('md')]: {
					width: '80%',
				},
				[theme.breakpoints.down('sm')]: {
					width: '100%',
				},
			},
		},
		'& .banner-left-img': {
			position: 'relative',
			height: '100%',
			'& img': {
				width: '100%',
				height: 'auto',
				position: 'absolute',
				bottom: theme.spacing(-0.75),
				[theme.breakpoints.down('md')]: {
					width: '50%',
					margin: '0 auto',
					position: 'static',
				},
				[theme.breakpoints.down('sm')]: {
					width: '100%',
				},
			},
			[theme.breakpoints.down('xxl')]: {
				bottom: theme.spacing(-1),
			},
			[theme.breakpoints.down('xlg')]: {
				transform: 'scale(1.2)',
				bottom: '32px',
			},
			[theme.breakpoints.down('lg')]: {
				display: 'none',
			},
			[theme.breakpoints.down('md')]: {
				transform: 'none',
				bottom: theme.spacing(-0.375),
				textAlign: 'center',
				display: 'block',
			},
		},
		'& .MuiGrid-container': {
			[theme.breakpoints.down('lg')]: {
				flexDirection: 'column-reverse',
			},
		},
	},
}));
export const StyledTournamenCards = styled(Grid)(({ theme }) => ({
	// background: theme.palette.colors.counterBg,
	borderRadius: '10px',
	height: '100%',
	overflow: 'hidden',
	padding: '32px',
	background: 'var(--sidebar-bg)',

	position: 'relative',
	[theme.breakpoints.down('md')]: {
		padding: '10px',
	},

	'& .tournament-img': {
		// display:'none',
		position: 'absolute',
		right: theme.spacing(-11.625),
		bottom: theme.spacing(-6.7375),

		[theme.breakpoints.down('lg')]: {
			position: 'relative',
			top: theme.spacing(3),
			right: 0,
		},
		'& img': {
			width: '80%',
			height: '80%',
			objectFit: 'cover',
		},
	},

	'& .tournament-tabs': {
		'& .MuiTabs-flexContainer': {
			margin: theme.spacing(0.625, 0, 1),
			width: '100%',
			'& .MuiButtonBase-root': {
				width: '50%',
			},
		},
		'& .multi-them-tab': {
			'& .MuiTabs-flexContainer': {
				'& .MuiButtonBase-root': {
					width: '33.33%',
				},
			},
		},
		'& .overview-card-wrap': {
			'& .MuiTypography-body1': {
				fontSize: '1rem',
				fontWeight: '700',
				fontFamily: theme.typography.fontFaimlyTwo,
				marginBottom: '10px',
				// [theme.breakpoints.down('xl')]: {
				//   fontSize:theme.spacing(0.75),
				// },
				[theme.breakpoints.down('sm')]: {
					fontSize: '10px',
				},
			},
			'& .MuiBox-root': {
				fontWeight: theme.typography.fontWeightLight,
				fontFamily: theme.typography.fontFaimlyTwo,
				fontSize: theme.spacing(0.75),
			},
			'& .overview-card': {
				textAlign: 'center',
				padding: theme.spacing(0.6),
				height: '100%',
				'& .MuiTypography-body1': {
					fontSize: '14px',
					fontWeight: theme.typography.fontWeightLight,
					textTransform: 'capitalize',
					textAlign: 'left',
					[theme.breakpoints.down('xl')]: {
						fontSize: theme.spacing(0.75),
					},
				},
				'& .MuiTypography-h4': {
					fontSize: theme.spacing(1.4),
					fontWeight: '700',
					// color:"#ffffff",
					textTransform: 'capitalize',
					overflow: 'hidden',
					textOverflow: 'ellipsis',
					width: '100%',
					textAlign: 'left',
					marginTop: '10px',
					[theme.breakpoints.down('xl')]: {
						fontSize: '1rem',
					},
				},
			},
			'& .MuiGrid-container': {
				// background: theme.palette.colors.profileFormBg,
				padding: '10px',
				borderRadius: '1rem',
				marginTop: '1rem',
			},
		},
		'& .overview-btn-wrap': {
			display: 'flex',
			alignItems: 'center',
			margin: theme.spacing(2, 0, 1),
			[theme.breakpoints.down('md')]: {
				flexDirection: 'column',
				textAlign: 'center',
			},
			'& .MuiButton-root': {
				minWidth: theme.spacing(10),
				[theme.breakpoints.down('md')]: {
					marginBottom: '1rem',
				},
				[theme.breakpoints.down('sm')]: {
					width: '100%',
				},
			},
			'& .overview-btn-right': {
				marginLeft: '1rem',
			},
			'& .rebuy-wrapper': {
				display: 'flex',
				justifyContent: 'space-between',
				width: '100%',
			},
		},
		'& .MuiTabs-scroller ': {
			display: 'flex',
			justifyContent: 'flex-start',
			'& .MuiButtonBase-root': {
				[theme.breakpoints.down('xl')]: {
					minWidth: '20%',
				},
			},
		},
		'& .MuiTableBody-root': {
			'& .MuiTableRow-root': {
				borderRadius: '1rem',
				position: 'relative',
				// boxShadow:`2px 0px 0px 1px ${theme.palette.colors.tableBorder}`,
				'& .MuiTableCell-root': {
					'&.active': {
						borderTop: `1px solid ${theme.palette.colors}`,
						'&:first-of-type': {
							borderTopLeftRadius: '10px',
							borderBottomLeftRadius: '10px',
							borderLeft: `1px solid ${theme.palette.colors}`,
						},
						'&:last-of-type': {
							borderTopRightRadius: '10px',
							borderBottomRightRadius: '10px',
							borderRight: `1px solid ${theme.palette.colors}`,
						},
					},
				},
			},
		},
		'& .tournament-table-wrap': {
			background: theme.palette.colors,
			padding: '1rem',
			borderRadius: theme.spacing(0.5),
			overflowY: 'auto',
			maxHeight: theme.spacing(19.2),
			// minHeight:theme.spacing(19.2),
			'& .MuiTableBody-root': {
				'& .MuiTableRow-root': {
					'&:first-of-type': {
						border: `1px solid ${theme.palette.colors}`,
						'& .MuiTableCell-root': {
							'&:first-of-type': {
								// borderTopLeftRadius:"10px",
								// borderBottomLeftRadius:"10px",
							},
							'&:last-of-type': {
								// borderTopRightRadius:"10px",
								// borderBottomRightRadius:"10px",
							},
						},
					},
				},
			},
		},
	},
	'& .tournament-bg': {
		position: 'relative',
		borderRadius: theme.spacing(0.75),
		overflow: 'hidden',
		height: '100%',
		'& img': {
			width: '100%',
			height: '100%',
			objectFit: 'cover',
		},
	},
	'& .tournament-container': {
		position: 'relative',
		zIndex: 2,
	},
	'& .tournament-img-wrap': {
		position: 'relative',
		borderRadius: '12px',
		overflow: 'hidden',
		paddingBottom: '100%',
		'& img': {
			width: '100%',
			height: '100%',
			position: 'absolute',
			top: 0,
			left: 0,
		},
	},
	'& .tournament-top-right': {
		paddingLeft: '10px',
		[theme.breakpoints.down('md')]: {
			marginLeft: 0,
		},
		'& .tournament-badge': {
			fontSize: '1rem',
			fontWeight: '400',
			color: '#ffffff',
			background: '#00000040',
			padding: '5px 8px',
			display: 'inline-block',
			borderRadius: '5px',
			textTransform: 'capitalize',
		},
		'& .tournament-heading': {
			textTransform: 'capitalize',
			fontWeight: '600',
			fontSize: '32px',
			margin: '0 0 10px',
			[theme.breakpoints.down('md')]: {
				fontSize: '24px',
			},
		},
		'& .tournament-date-wrap': {
			display: 'flex',
			alignItems: 'center',
			gap: '10px',
			[theme.breakpoints.down('md')]: {
				flexDirection: 'column',
				alignItems: 'flex-start',
			},
		},
		'& .tournament-date-card': {
			borderRadius: '5px',
			padding: '5px 10px',
			textAlign: 'center',
			background: '#00000040',
			[theme.breakpoints.down('md')]: {
				width: '100%',
				margin: theme.spacing(0.2, 0),
			},
			'& .MuiTypography-body1': {
				fontSize: '0.8rem',
			},
		},
		'& .price-pool-wrap': {
			display: 'flex',
			gap: '10px',
			margin: '16px 0',
			[theme.breakpoints.down('sm')]: {
				flexDirection: 'column',
			},
			'& .price-pool-card-left': {
				background: 'var(--socialLinksBg)',
				minHeight: '44px',
				borderRadius: '8px',
				padding: '10px',
				overflow: 'hidden',
				display: 'flex',
				position: 'relative',
				alignItems: 'center',
				fontSize: '13px',
				textTransform: 'uppercase',
				// fontStyle:'italic',
				fontWeight: '600',
				// minWidth:theme.spacing(11.25),
				// animationDuration: '2.8s',
				// animationTimingFunction: 'ease-in-out',
				// animationIterationCount:' infinite',
				// animationName:'bgAnimation',
				// '@keyframes bgAnimation': {
				//   '0%, 8.3%': {background:theme.palette.colors.tabHover },
				//   '8.3%,25%': {  background:theme.palette.colors.tabHover },
				//   '33.33%, 100%': { background:theme.palette.colors.themeGradient, }
				// },
				// '&:before' :{
				//   position:'absolute',
				//   content:"''",
				//   top:0,
				//   left:0,
				//   width:'100%',
				//   height:'100%',
				//   backgroundImage: `url(${coinsBg.src})`,
				//   backgroundSize:'cover',
				//   animationDuration: '2.8s',
				//   animationTimingFunction: 'ease-in-out',
				//   animationIterationCount:' infinite',
				//   animationName:'bgImgAnimation',
				//   '@keyframes bgImgAnimation'  : {
				//     '0%, 8.3%': {opacity:'0'},
				//     '8.3%,25%': {  opacity:'0' },
				//     '33.33%, 100%': { opacity:'1'}

				//   }
				// },

				'& .MuiTypography-h5': {
					fontWeight: '800',
					fontStyle: 'italic',
					textTransform: 'uppercase',
					fontSize: '24px',
				},

				'& .slide-text-1, & .slide-text-2': {
					// position: 'absolute',
					// display: 'block',
					// top: '50%',
					// left:'50%',
					textAlign: 'center',
					width: '100%',
					// transform:'translate(-25%, -50%)',
					// animationDuration: '2.8s',
					// animationTimingFunction: 'ease-in-out',
					// animationIterationCount:' infinite',
					zIndex: 2,
					'& .MuiTypography-root': {
						fontSize: '13px',
						padding: '0',
					},
				},
				'& .slide-text-1': {
					// animationName:' anim-1'
				},
				'& .slide-text-2': {
					// animationName:' anim-2',
					display: 'flex',
					alignItems: 'center',
					animationDuration: '2.8s',
					justifyContent: 'center',
					'& .MuiTypography-body1': {
						fontWeight: '800',
						fontSize: '32px',
					},
				},
			},
			'& .price-pool-card-right': {
				fontWeight: '700',
				fontSize: '22px',
				borderRadius: '8px',
				background: 'rgba(20,117,225)',
				minWidth: '260px',
				padding: '10px 16px',
				display: 'flex',
				alignItems: 'center',
				justifyContent: 'center',
				textTransform: 'capitalize',
				[theme.breakpoints.down('xl')]: {
					fontSize: '1rem',
				},
				'& .MuiTypography-h3': {
					fontSize: '22px',
				},
			},
		},
	},
}));
