/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { useEffect, useMemo } from 'react';
import { isMobile } from 'react-device-detect';
import { useDispatch, useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getItem } from 'helpers/localstorage.helpers';

import { SHOW_SIDE_NAV } from 'constants/index';
import './footer.scss';
import { List, ListItem } from '@mui/material';
import InstagramIcon from '@mui/icons-material/Instagram';
import XIcon from '@mui/icons-material/X';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import FacebookIcon from '@mui/icons-material/Facebook';
import { Launch } from "@mui/icons-material/index";
import { getCmsDataStart } from '../../../redux-saga/redux/cms/index';
import footerFirstImage from '../../../assets/images/footer/footer1.png';
import footerSecondImage from '../../../assets/images/footer/footer2.png';
import footerThirdImage from '../../../assets/images/footer/footer3.png';
import footerFourthImage from '../../../assets/images/footer/footer4.png';

const FooterCMSElement = ({ item }) => (
  <ListItem
    key={`listItem ${item.name}`}
    style={{ padding: '0px' }}
  >
    {item.contentType === 'content' ?
      <NavLink to={item.link || ''}>
        {`${item.name ? item.name.substring(0, isMobile ? 10 : 16) : ''}${item.name.length > (isMobile ? 10 : 16) ? '...' : ''}`}
      </NavLink> :
      <NavLink to={item.content || ''} className='d-flex align-items-center gap-1'>
        <div>
          {`${item.name ? item.name.substring(0, isMobile ? 10 : 16) : ''}${item.name.length > (isMobile ? 10 : 16) ? '...' : ''}`}
        </div>
        <Launch style={{ width: '12px', height: '12px' }} />
      </NavLink>}
  </ListItem>
)

const Footer = () => {
  const dispatch = useDispatch();
  const showSideNav = getItem(SHOW_SIDE_NAV);
  const { t } = useTranslation();

  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://d7bc5d42-996f-4b66-a3ff-b941d5619c60.snippet.anjouangaming.org/anj-seal.js";
    script.async = true;
    script.type = "text/javascript"
    document.body.appendChild(script);
    script.onload = () => {
      if (window.anj_d7bc5d42_996f_4b66_a3ff_b941d5619c60) {
        window.anj_d7bc5d42_996f_4b66_a3ff_b941d5619c60.init();
      }
    };

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  useEffect(() => {
    dispatch(getCmsDataStart());
  }, []);

  const { cmsData } = useSelector((state) => state.sportbook.cms);
  const { settingData } = useSelector((state) => state?.general);
  const { showChat } = useSelector((state) => state?.settings);
  const setting = settingData?.siteInformation;

  const aboutUsListItem = useMemo(() => {
    if (cmsData) {
      return cmsData.filter(data => data.footerDisplay && data.pageType === 'AboutUs')?.
        map(newData => ({ ...newData, name: newData.title, link: `/cms/${newData.slug}` }))
    }
    return []
  }, [cmsData])

  const sportsListItem = useMemo(() => {
    if (cmsData) {
      return cmsData.filter(data => data.footerDisplay && data.pageType === 'Sports')?.
        map(newData => ({ ...newData, name: newData.title, link: `/cms/${newData.slug}` }))
    }
    return []
  }, [cmsData])

  const casinoListItem = useMemo(() => {
    if (cmsData) {
      return cmsData.filter(data => data.footerDisplay && data.pageType === 'Casino')?.
        map(newData => ({ ...newData, name: newData.title, link: `/cms/${newData.slug}` }))
    }
    return []
  }, [cmsData])

  const supportListItem = useMemo(() => {
    if (cmsData) {
      return cmsData.filter(data => data.footerDisplay && data.pageType === 'Support')?.
        map(newData => ({ ...newData, name: newData.title, link: `/cms/${newData.slug}` }))
    }
    return []
  }, [cmsData])

  const communityListItem = useMemo(() => {
    if (cmsData) {
      return cmsData.filter(data => data.footerDisplay && data.pageType === 'Community')?.
        map(newData => ({ ...newData, name: newData.title, link: `/cms/${newData.slug}` }))
    }
    return []
  }, [cmsData])

  return (
    <footer
      // style={{
      //   maxWidth: isMobile ? '100%' : 'calc(100% - 240px)',
      //   margin: '3rem 0px 0px auto', background: "#121418"
      // }}
      className={`mt-3 pt-3 footer-head-container ${!showSideNav ? '' : 'sidebar-close sidebar-close-desktop'} ${!showChat ? 'chat-close' : ''}`}
    >
      <div className="footer-top">
        <div className="footer-content content-wrapper container-lg custom-spacer">
          <div className="row footer-row-container">
            {/* <div className="col-lg-3 col-md-3 col-6">
              <div className="footer-about my-3">
                <div className="footer-logo">
                  <img
                    height={100}
                    width={100}
                    src={setting?.logo ? setting.logo : '/images/z50logo.png'}
                    alt="footer logo"
                  />
                </div>
                <p className="m-0">
                  It is a long established fact that a reader will be distracted
                  by the readable content of a page when looking at its layout.
                </p>
              </div>
            </div> */}

            <div className="col-lg-2 col-md-2 col-6">
              <div className="footer-linking d-flex justify-content-between my-2">
                <h5 className="m-0">Awareness</h5>
                <List>
                  {/* {sportListItem.map((item) => (
                    <ListItem
                      key={`listItem ${item.name}`}
                      style={{ padding: '0px' }}
                    >
                      <NavLink to={item.url || ''}>{item.name}</NavLink>
                    </ListItem>
                  ))} */}
                  {sportsListItem.slice(0, 7).map((item) => (
                    <FooterCMSElement item={item} />
                  ))}
                </List>
              </div>
            </div>

            <div className="col-lg-2 col-md-2 col-6">
              <div className="footer-linking d-flex justify-content-between my-2">
                <h5 className="m-0">Explore </h5>
                <List>
                  {/* {casinoItems.map((item) => (
                    <ListItem
                      key={`listItem ${item.name}`}
                      style={{ padding: '0px' }}
                    >
                      <NavLink to={item.url || ''}>{item.name}</NavLink>
                    </ListItem>
                  ))} */}
                  {casinoListItem.slice(0, 7).map((item) => (
                    <FooterCMSElement item={item} />
                  ))}
                </List>
              </div>
            </div>

            <div className="col-lg-2 col-md-2 col-6">
              <div className="footer-linking d-flex justify-content-between my-2">
                <h5 className="m-0">Information</h5>
                <List>
                  {/* {supportistItems.map((item) => (
                    <ListItem
                      key={`listItem ${item.name}`}
                      style={{ padding: '0px' }}
                    >
                      <NavLink to={item.url || ''}>{item.name}</NavLink>
                    </ListItem>
                  ))} */}
                  {supportListItem.slice(0, 7).map((item) => (
                    <FooterCMSElement item={item} />
                  ))}
                </List>
              </div>
            </div>

            {/* copies */}
            <div className="col-lg-2 col-md-2 col-6">
              <div className="footer-linking d-flex justify-content-between my-2">
                <h5 className="m-0">How to</h5>
                <List>
                  {/* {communityList.map((item) => (
                    <ListItem
                      key={`listItem ${item.name}`}
                      style={{ padding: '0px' }}
                    >
                      <NavLink to={item.url || ''}>{item.name}</NavLink>
                    </ListItem>
                  ))} */}
                  {communityListItem.slice(0, 7).map((item) => (
                    <FooterCMSElement item={item} />
                  ))}
                </List>
              </div>
            </div>

            <div className="col-lg-2 col-md-2 col-6">
              <div className="footer-linking d-flex justify-content-between my-2">
                <h5 className="m-0">About us</h5>
                <List>
                  {aboutUsListItem.slice(0, 7).map((item) => (
                    <FooterCMSElement item={item} />
                  ))}
                </List>
              </div>
            </div>

            {/* {!!aboutUsListItem?.slice(5, 10).length &&
              <div className="col-lg-2 col-md-2 col-6">
                <div className="footer-linking d-flex justify-content-between my-2">
                  <h5 className="m-0">More Pages</h5>
                  <List>
                    {aboutUsListItem.slice(5, 10).map((item) => (
                      <ListItem
                        key={`listItem ${item.name}`}
                        style={{ padding: '0px' }}
                      >
                        <NavLink to={item.link || ''}>{item.name}</NavLink>
                      </ListItem>
                    ))}
                  </List>
                </div>
              </div>} */}

            {/* <div className="col-lg-2 col-md-2 col-6">
              <div className="footer-linking d-flex justify-content-between my-2">
                <h5 className="m-0">Language</h5>
                <List>
                  {languageList.map((item) => (
                    <ListItem
                      key={`listItem ${item.name}`}
                      style={{ padding: '0px' }}
                    >
                      <NavLink to={item.url || ''}>{item.name}</NavLink>
                    </ListItem>
                  ))}
                  {languageListItem.slice(0, 7).map((item) => (
                    <ListItem
                      key={`listItem ${item.name}`}
                      style={{ padding: '0px' }}
                    >
                      {item.contentType === 'content' ? <NavLink to={item.link || ''}>{item.name}</NavLink> :
                        <NavLink  to={item.content || ''}>
                          <div className='d-flex align-items-center gap-1'>
                            {item.name} <Launch style={{ width: '12px', height: '12px' }} />
                          </div>
                        </NavLink>}
                    </ListItem>
                  ))}
                </List>
              </div>
            </div> */}
          </div>
        </div>
      </div>
      <div className="footer-content content-wrapper container-lg custom-spacer">
        <div className="Image-Container">
          <div>
            <img src={footerThirdImage} alt="" className='cursor-pointer' onClick={
              () => window.open('https://www.gambleaware.org/', '_blank')
            } />
          </div>
          <div className='second-image'>
            <img src={footerSecondImage} alt="" className='cursor-pointer' onClick={
              () => window.open('https://ibia.bet/', '_blank')
            } />
          </div>
          <div>
            <img src={footerFourthImage} alt="" className='cursor-pointer' onClick={
              () => window.open('https://gamban.com/', '_blank')
            } />
          </div>
          <div>
            <img src={footerFirstImage} alt="" />
          </div>
        </div>
      </div>

      <div className='socialMediaIcons'>

        <a href="https://www.facebook.com" target="_blank" rel="noreferrer"> <FacebookIcon /></a>
        <a href="https://www.linkedin.com" target="_blank" rel="noreferrer"><LinkedInIcon /></a>
        <a href="https://www.instagram.com" target="_blank" rel="noreferrer"> <InstagramIcon /> </a>
        <a href="https://www.x.com" target="_blank" rel="noreferrer"> <XIcon /> </a>


      </div>

      <div className="content-wrapper container-lg custom-spacer">
        <div className="footer-bottom align-items-center justify-content-between">
          <div>
            <img
              height={100}
              width={100}
              src={setting?.logo ? setting.logo : '/images/z50logo.png'}
              alt="footer logo"
            />
          </div>
          {/* <div>
            <p>©{t('footerRightsReserved')} </p>
          </div> */}
          <div>
            <p> {cmsData ? <div dangerouslySetInnerHTML={{ __html: cmsData?.find(data => data.slug === 'footer')?.content }} /> : <p>{t('footerAboutSite')}</p>}</p>
          </div>
          {/* <div>
            <p>
              Never let anyone steal your joy. Not even us. Call 1-800 GAMBLER (426-4537) if your gambling is stealing your joy.{' '}
            </p>
          </div> */}
          {/* <div>
            <p>
              Support support@Z50.ca | Partners partner@Z50.ca | Media media@Z50.ca{' '}
            </p>
          </div> */}
          <div>
            <div id="anj-d7bc5d42-996f-4b66-a3ff-b941d5619c60" data-anj-seal-id="d7bc5d42-996f-4b66-a3ff-b941d5619c60"
              data-anj-image-size="128" data-anj-image-type="basic-small" style={{ width: 50, margin: 'auto' }} />
            {/* <img
              src={footerBottomImage}
              // className='footer-png'
              width={50}
              height={50}
              alt="GC"
            /> */}
          </div>
        </div>

        <div className="language-wrap">
          {/* <div className="copyright-section d-flex align-items-center justify-content-center">
            <p className="m-0"> ©{t('footerRightsReserved')} </p>
          </div> */}
          {/* <div className='dropdown'>
            <button
              className='btn btn-secondary dropdown-toggle shadow-none'
              type='button'
              id='dropdownMenuButton1'
              data-bs-toggle='dropdown'
              aria-expanded='false'
            >
              <img src='/assets/images/homePage/earth.png' alt='Language' />
              English
            </button>
            <ul className='dropdown-menu' aria-labelledby='dropdownMenuButton1'>
              <li>
                <a className='dropdown-item' href='#'>
                  Action
                </a>
              </li>
              <li>
                <a className='dropdown-item' href='#'>
                  Another action
                </a>
              </li>
              <li>
                <a className='dropdown-item' href='#'>
                  Something else here
                </a>
              </li>
            </ul>
          </div> */}
        </div>
      </div>
      {/* <div className="footer-bottom-linking d-md-flex justify-content-center align-items-center">
        <p className="m-0">
          Support
          <NavLink to="#">{setting?.supportEmail}</NavLink>
        </p>
        <p className='m-0'>
          Partners
          <NavLink to='#'>partners@ARC.app</NavLink>
        </p>
        <p className='m-0'>
          Legal
          <NavLink to='#'>legal@ARC.app</NavLink>
        </p>
      </div> */}
    </footer>
  );
};
export default Footer;
