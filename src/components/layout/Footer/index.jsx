import React from 'react'; // useState
import { Box, Typography, useTheme } from '@mui/material';
import { NavLink } from 'react-router-dom';
import CurrenciesSection from '@component/Common_Sections/CurrenciesSection';
import CustomButtonIcon from '@component/Common_UI/CustomButton/CustomButtonIcon';
import i18next from 'i18next';
import { isObject } from 'lodash';
import footerTextContent from './constant/index';
import useFooterContent from './hooks/useFooterContent';
import CustomTextField from '../../Common_UI/CustomTextField/CustomTextField';
import useLanguageSelectorHooks from '../SideNavbar/hooks/useLanguageSelectorHooks';
import { defaultLanguage } from '../LanguageSelector/constant';
import useOddFormatorSelectorHooks from '../SideNavbar/hooks/useOddFormatorSelectorHooks ';
import footerIcon from '../../../../public/assets/images/svg-images/footer18+.svg';
import FooterWrapper from './style';

const Footer = () => {
  const theme = useTheme();
  const { FormattedCms, footerContent } = useFooterContent();

  // const [language, setLanguage] = useState('en');

  // const languageOptions = [
  //   { value: 'en', label: 'English' },
  //   { value: 'pt', label: 'Portuguese' },
  // ];

  const {
    // t, handleChange,
    languageOptions,
    languageChangeHandler,
    selectedLanguageIndex,
  } = useLanguageSelectorHooks();
  const { oddFormatesOptions, formatorChangeHandler, selectedOddFormate } = useOddFormatorSelectorHooks();

  return (
    <FooterWrapper theme={theme} className="footer-wrapper">
      <Box className="footer-section">
        <Box className="footer-wrap">
          <Box className="footer-container">
            <Box className="footer-nav-links-grid">
              <Box className="brand-logo-wrap">
                <NavLink to="/" className="brand-logo-box">
                  <img src={footerTextContent.brandLogo} alt="Brand Logo" />
                </NavLink>

                <Box className="footer-social-box">
                  {footerTextContent.footerSocialContent.map((social, idx) => (
                    <CustomButtonIcon
                      key={social.href || idx}
                      component="a"
                      href={social.href}
                      target={social.external ? '_blank' : '_self'}
                      rel={social.external ? 'nofollow noopener noreferrer' : ''}
                    >
                      {social.socialIcon}
                    </CustomButtonIcon>
                  ))}
                </Box>
              </Box>

              {FormattedCms?.map((section, idx) => (
                <Box key={`fommatedCms-${section.category}-${idx}`} className="footer-nav-link-wrap">
                  <Typography variant="h6" className="title-text">
                    {section.category}
                  </Typography>
                  <Box className="footer-nav-link-box">
                    {section.items.map((link, index) => {
                      // If this is the Live Support CMS entry, open Intercom instead of navigating
                      const slug = link?.slug?.toString?.() || '';
                      const title = isObject(link?.title) ? link?.title?.[i18next?.language] : link?.title || '';
                      const isLiveSupport = slug === 'live-support' || title?.toLowerCase().includes('live support');

                      if (isLiveSupport) {
                        return (
                          <Box
                            key={`footer-navigation-${link.id}-${index}`}
                            component="span"
                            className="link-text"
                            role="button"
                            tabIndex={0}
                            onClick={() => {
                              try {
                                if (typeof window !== 'undefined' && typeof window.Intercom === 'function') {
                                  window.Intercom('show');
                                }
                              } catch (err) {
                                // swallow
                              }
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                try {
                                  if (typeof window !== 'undefined' && typeof window.Intercom === 'function') {
                                    window.Intercom('show');
                                  }
                                } catch (err) {
                                  // swallow
                                }
                              }
                            }}
                          >
                            {link.footerDisplay && isObject(link?.title)
                              ? link?.title?.[i18next?.language]
                              : link?.title}
                            {link.externalIcon && (
                              <Box component="span" className="icon-box">
                                {link.externalIcon}
                              </Box>
                            )}
                          </Box>
                        );
                      }

                      return (
                        <NavLink
                          key={`footer-navigation-${link.id}-${index}`}
                          to={
                            link.contentType === 'link'
                              ? isObject(link?.content)
                                ? link?.content?.[i18next?.language]
                                : link?.content
                              : `/cms/${link.slug}`
                          }
                          className="link-text"
                          target={link.external ? '_blank' : '_self'}
                          rel={link.external ? 'noopener noreferrer' : ''}
                        >
                          {link.footerDisplay &&
                            (isObject(link?.title) ? link?.title?.[i18next?.language] : link?.title)}
                          {link.externalIcon && (
                            <Box component="span" className="icon-box">
                              {link.externalIcon}
                            </Box>
                          )}
                        </NavLink>
                      );
                    })}
                  </Box>
                </Box>
              ))}

              <Box className="language-dropdown-box">
                <CustomTextField
                  inputType="selectField"
                  value={
                    selectedLanguageIndex
                      ? languageOptions?.[selectedLanguageIndex]?.value?.toUpperCase()
                      : defaultLanguage.toUpperCase()
                  }
                  onChange={(e) => {
                    const index = languageOptions.findIndex((lang) => lang.value === e.target.value);
                    if (index >= 0) {
                      languageChangeHandler(index);
                    }
                  }}
                  options={languageOptions.map((lang) => ({
                    value: lang.value.toUpperCase(),
                    label: lang.text,
                  }))}
                />
                <CustomTextField
                  inputType="selectField"
                  value={oddFormatesOptions?.find((info) => info.value === selectedOddFormate)?.value || 'Decimal'}
                  onChange={(e) => {
                    const index = oddFormatesOptions.findIndex((lang) => lang.value === e.target.value);
                    if (index >= 0) {
                      formatorChangeHandler(index);
                    }
                  }}
                  options={oddFormatesOptions.map((lang) => ({
                    value: lang.value,
                    label: lang.text,
                  }))}
                />
              </Box>
            </Box>

            <Box className="footer-text-wrap">
              <CurrenciesSection />

              <Box className="footer-text-box">
                <Box className="footer-icons">
                  <Box
                    id="anj-0d7a736b-bcd0-4316-8728-256936808686"
                    data-anj-seal-id="0d7a736b-bcd0-4316-8728-256936808686"
                    data-anj-image-size="60"
                    data-anj-image-type="basic-small"
                  />
                  <img className="footer-img" src={footerIcon} alt="18+" />
                </Box>
                <Typography variant="p" className="footer-text">
                  <Box
                    dangerouslySetInnerHTML={{
                      __html: isObject(footerContent?.content)
                        ? footerContent?.content?.[i18next?.language]
                        : footerContent?.content,
                    }}
                  />
                </Typography>

                <Box className="footer-text-link-box">
                  {footerTextContent.footerContactContent.map((contact, idx) => (
                    <Typography key={contact.href || idx} variant="body1" className="footer-text">
                      {contact.labelText}{' '}
                      <NavLink to={contact.href} className="footer-text-link">
                        {contact.linkText}
                      </NavLink>
                    </Typography>
                  ))}
                </Box>
                <Typography variant="p" className="footer-text">
                  {footerTextContent.copyrightText}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </FooterWrapper>
  );
};

export default Footer;
