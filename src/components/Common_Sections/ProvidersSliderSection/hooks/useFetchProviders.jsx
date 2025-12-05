// import React from 'react'
import { useSelector } from 'react-redux';
import { useMemo } from 'react';
import i18n from '../../../../translation';
import CustomProviderCard from '../../../Common_UI/CustomProviderCard';

const useFetchProviders = () => {
  const { providerList } = useSelector((state) => state.casino.allGames);

  const langCode = i18n.language || 'en';
  const formattedProviders = providerList
    ?.filter((provider) => provider.thumbnailUrl)
    ?.map((item) => ({
      id: item.casinoProviderId,
      img: item?.thumbnailUrl,
      providerName: item?.name?.[langCode],
    }));

  const providersSlider = useMemo(() => {
    if (!formattedProviders?.length) return [];

    return Array.from({ length: formattedProviders.length * 2 }, (_, i) => {
      const provider = formattedProviders?.[i % formattedProviders.length];
      return {
        id: i + 1,
        providerCardContent: (
          <CustomProviderCard
            providerImgSrc={provider?.img}
            providerName={provider?.providerName}
            providerId={provider?.id}
          />
        ),
      };
    });
  }, [formattedProviders]);

  return { formattedProviders, providersSlider };
};

export default useFetchProviders;
