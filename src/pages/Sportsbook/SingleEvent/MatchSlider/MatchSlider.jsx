// import React from 'react';
// import { Box } from '@mui/material';
// import { MatchSliderWrapper } from './style';
// import { NextButton, PrevButton } from '../../../components/common-ui/CarouselButtons';
// import useCustomCarousel from '../../../../hooks/useCustomCarousel';
// import useCaraouselButtonsActions from '../../../../hooks/useCaraouselButtonsActions';
// import MatchCard from './MatchCard';

// const MatchSlider = () => {
//   const [ emblaRef, emblaApi ] = useCustomCarousel();
//   const { prevBtnDisabled, nextBtnDisabled, scrollPrev, scrollNext } = useCaraouselButtonsActions(emblaApi);

//   return (
//     <MatchSliderWrapper>
//       <Box className="match-slider-wrap">
//         <Box className="match-slider-box">
//           <PrevButton onClick={scrollPrev} disabled={prevBtnDisabled} />
//           <Box className="embla" ref={emblaRef}>
//             <Box className="embla__container">
//               {Array(10)
//                 .fill('')
//                 .map(() => (
//                   <Box className="embla__slide">
//                     <MatchCard />
//                   </Box>
//                 ))}
//             </Box>
//           </Box>
//           <NextButton onClick={scrollNext} disabled={nextBtnDisabled} />
//         </Box>
//       </Box>
//     </MatchSliderWrapper>
//   );
// };

// export default MatchSlider;
