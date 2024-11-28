import config from 'config/app.config';
import React, { useRef, useState } from 'react';
import { PropTypes } from 'prop-types';

export const GameImg = ({ imgSrc, shouldLoad = true }) => {
	const [load, setLoad] = useState(true);
	const [error, isError] = useState(false);
	const cardImageRef = useRef(null);

	const styles = {
		filter: load ? 'blur(20px)' : 'none',
		transition: load ? 'none' : 'filter 0.1s ease-out',
		objectFit: 'cover',
		borderRadius: '8px',
	};

	const imgStyle = shouldLoad || error ? styles : {};

	return (
		<img
			src={imgSrc}
			loading="lazy"
			style={imgStyle}
			onError={() => {
				isError(true);
				if (cardImageRef?.current) {
				  cardImageRef.current.src = '/images/dummyImage.jpg';
				}
			  }}                    
			  ref={cardImageRef}
			onLoad={() => {
				setLoad(false);			}}
			
			alt=""
		/>
	);
};
GameImg.defaultProps = {
	shouldLoad: false,
};
GameImg.propTypes = {
	imgSrc: PropTypes.string.isRequired,
	shouldLoad: PropTypes.bool,
};
