/* eslint-disable array-bracket-spacing */
import useEmblaCarousel from 'embla-carousel-react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import Autoplay from 'embla-carousel-autoplay';

const useCustomCarousel = ({ allowAutoplay = false, loop = false, dragFree = false, slidesToScroll = null } = {}) => {
  const options = {
    loop,
    dragFree,
    draggable: !dragFree,
    containScroll: 'trimSnaps',
    ...(slidesToScroll ? { slidesToScroll } : {}),
  };
  const plugins = [WheelGesturesPlugin()];

  if (allowAutoplay) {
    const autoplayOptions = { delay: 7000, stopOnInteraction: false };
    plugins.push(Autoplay(autoplayOptions));
  }
  const [emblaRef, emblaApi] = useEmblaCarousel(options, plugins);
  return [emblaRef, emblaApi];
};

export default useCustomCarousel;
