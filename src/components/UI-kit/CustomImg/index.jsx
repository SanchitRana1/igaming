import React, { useEffect, useRef } from 'react';

const CustomImg = ({ imgSrc = '', fallBack = '', imgClass = '', alt = '' }) => {
  const imgRef = useRef();
  const imgUrl = imgSrc || fallBack;

  const handleImgError = (e) => {
    const fallBackSplitByLocation = fallBack.split('/');
    const fallBackImgName = fallBackSplitByLocation[ fallBackSplitByLocation.length - 1 ];
    if (fallBack && !e.target.src.includes(fallBackImgName) && imgSrc !== fallBack) {
      e.target.src = fallBack;
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          const src = img.getAttribute('data-src');
          img.setAttribute('src', src);
          observer.disconnect();
        }
      });
    });
    observer.observe(imgRef.current);
  }, []);

  return (
    <img
      ref={imgRef}
      loading="lazy"
      data-src={imgUrl}
      onError={handleImgError}
      src={fallBack}
      className={imgClass}
      alt={alt}
    />
  );
};

export default CustomImg;
