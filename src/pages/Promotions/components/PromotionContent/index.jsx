import React, { useMemo } from 'react';
import { Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
// import dayjs from 'dayjs';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import { useTranslation } from 'react-i18next';
import usePromotionsContent from '../../hooks/usePromotionsContent';
import CustomButtonIcon from '../../../../components/Common_UI/CustomButton/CustomButtonIcon';
import ArrowLeftIcon from '../../../../assets/icons/Arrow-Left';
import CustomBreadcrumbs from '../../../../components/Common_UI/CustomBreadcrumbs/CustomBreadcrumbs';
// import FAQSection from '../../../../components/Common_Sections/FAQSection';
// import PromotionDetailsTextContent from './constant';
import ShieldIcon from '../../../../assets/icons/Shield';
import PaperPlaneIcon from '../../../../assets/icons/PaperPlaneIcon';
import { parsePromotionContent, groupContentByHeadings } from '../../../../helpers/helper';
import SBLoader from '../../../../components/layout/Loader-logo/SBLoader';
import TermsAndConditionsSection from '../TermsAndConditionsSection';
import QualifyingGames from '../QualifyingGames/QualifyingGames';
import CustomTable from '../../../../components/Common_UI/CustomTable';
import { BackButtonWrapper } from '../../../../style';
import PromotionContentWrapper from './style';

const imgPath = '/assets/images/stock-images/';

const gamesData = [
  { id: 1, thumbnailUrl: `${imgPath}game-img-01.webp`, gameIndicator: '40x' },
  { id: 2, thumbnailUrl: `${imgPath}game-img-02.webp`, gameIndicator: '40x' },
  { id: 3, thumbnailUrl: `${imgPath}game-img-03.webp`, gameIndicator: '40x' },
  { id: 4, thumbnailUrl: `${imgPath}game-img-04.webp`, gameIndicator: '40x' },
  { id: 5, thumbnailUrl: `${imgPath}game-img-05.webp`, gameIndicator: '40x' },
  { id: 6, thumbnailUrl: `${imgPath}game-img-06.webp`, gameIndicator: '40x' },
  { id: 7, thumbnailUrl: `${imgPath}game-img-07.webp`, gameIndicator: '40x' },
];

const tableColumns = [
  { id: 'rank', label: 'Rank' },
  { id: 'user', label: 'User' },
  { id: 'completedTime', label: 'Completed Time' },
  { id: 'prize', label: 'Prize', align: 'right' },
];

const tableData = [
  {
    id: 1,
    rank: '1st',
    user: 'PartialFX',
    completedTime: 'Jan 28, 2026 11:06 pm',
    prize: '1316.314998',
  },
  {
    id: 2,
    rank: '2nd',
    user: 'SuperBetter',
    completedTime: 'Jan 31, 2026 6:55 am',
    prize: '1316.314998',
  },
  {
    id: 3,
    rank: '3rd',
    user: 'PartialFX',
    completedTime: 'Jan 30, 2026 8:40 pm',
    prize: '1316.314998',
  },
  {
    id: 4,
    rank: '4th',
    user: 'SuperBetter',
    completedTime: 'Feb 7, 2026 1:03 pm',
    prize: '1316.314998',
  },
  {
    id: 5,
    rank: '5th',
    user: 'PartialFX',
    completedTime: 'Feb 12, 2026 1:02 pm',
    prize: '1316.314998',
  },
  {
    id: 6,
    rank: '6th',
    user: 'SuperBetter',
    completedTime: 'Feb 14, 2026 11:02 am',
    prize: '1316.314998',
  },
];

dayjs.extend(utc);
const PromotionContent = () => {
  const { contentLoading, promotionsContent, formattedDate } = usePromotionsContent();
  const navigate = useNavigate();
  const parsedContent = useMemo(() => {
    if (!promotionsContent?.content) return [];
    const contentBlocks = parsePromotionContent(promotionsContent.content);
    return groupContentByHeadings(contentBlocks);
  }, [promotionsContent?.content]);

  const { t } = useTranslation();
  //   const formatTerms = (termsString) => {
  //   if (!termsString) return [];
  //   return termsString
  //     .split(/\r?\n/)           // split on \r\n or \n
  //     .map((line) => line.trim())
  //     .filter((line) => line.length > 0); // remove empty lines
  // };

  const terms = [
    {
      id: promotionsContent?.id,
      title: t('termsAndConditions'),
      content: promotionsContent?.termsAndConditions || t('termsAndConditions'),
    },
  ];

  const getEventStatus = () => {
    if (!promotionsContent?.startDate || !promotionsContent?.endDate) return '';
    const start = dayjs.utc(promotionsContent?.startDate);
    const end = dayjs.utc(promotionsContent?.endDate);
    const now = dayjs.utc();

    if (now.isBefore(start)) {
      // Event not started yet
      // return `Starts on ${formattedDate(promotionsContent?.startDate)}`;
      return t('startsOn', {
        date: formattedDate(promotionsContent?.startDate),
      });
    }

    if (now.isAfter(end)) {
      // Event already ended
      // return `Ended on ${formattedDate(promotionsContent?.endDate)}`;
      return t('endedOn', {
        date: formattedDate(promotionsContent?.endDate),
      });
    }

    // Event ongoing
    // return `Ends ${formattedDate(promotionsContent?.endDate)}`;
    return t('endsOn', {
      date: formattedDate(promotionsContent?.endDate),
    });
  };

  const renderDynamicContent = () => {
    if (parsedContent?.length === 0) return null;

    return parsedContent?.map((section, index) => (
      <Box key={`${section?.heading || 'section'} -${index}`} className="inner-text-box">
        <Typography variant="h6" className="inner-title-text">
          <Box className="icon-box">{index === 0 ? <ShieldIcon /> : <PaperPlaneIcon />}</Box>
          <span>{section?.heading || ''}</span>
        </Typography>
        {section?.paragraphs.map((paragraph, pIndex) => (
          <Typography
            key={pIndex}
            variant="body1"
            className="inner-para-text"
            dangerouslySetInnerHTML={{
              __html: typeof paragraph === 'string' ? paragraph : paragraph?.html || '',
            }}
          />
        ))}
      </Box>
    ));
  };

  return (
    <PromotionContentWrapper className="promotion-content-wrapper">
      <Box className="promotions-content-page-wrap">
        <Box className="promotion-content-section">
          <Box className="promotion-content-wrap">
            {contentLoading ? (
              <Box className="game-loader">
                <SBLoader />
              </Box>
            ) : (
              <Box
                className="promotion-content-box"
                onClick={() => promotionsContent?.redirectUrl && navigate(promotionsContent?.redirectUrl)}
              >
                <BackButtonWrapper className="back-btn-wrapper">
                  <CustomButtonIcon
                    buttonType="tertiary"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate('/promotions');
                    }}
                  >
                    <ArrowLeftIcon />
                  </CustomButtonIcon>

                  <CustomBreadcrumbs
                    maxItems={3}
                    items={[
                      { label: t('promotions'), href: '/promotions' },
                      { label: promotionsContent?.name, href: `/${promotionsContent?.slug}` },
                    ]}
                  />
                </BackButtonWrapper>

                <Box className="promotion-details-box">
                  <Box className="img-box">
                    <img src={promotionsContent?.imageUrl} alt="Promotion" />
                  </Box>

                  <Box className="title-text-box">
                    <Typography variant="h5" className="title-text">
                      {promotionsContent?.name}
                    </Typography>

                    <Typography variant="body1" className="date-time-text">
                      {promotionsContent?.isLive && (
                        <Box component="span" className="live-label">
                          Live
                        </Box>
                      )}
                      {getEventStatus()}
                    </Typography>
                  </Box>

                  <QualifyingGames games={gamesData} />

                  <Box className="text-box">
                    <Box className="inner-text-wrap">{renderDynamicContent()}</Box>
                  </Box>

                  <CustomTable columns={tableColumns} data={tableData} />
                </Box>

                <TermsAndConditionsSection termsData={terms} />
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </PromotionContentWrapper>
  );
};

export default PromotionContent;
