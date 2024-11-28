/* eslint-disable react/jsx-no-useless-fragment */
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { LOADER_HANDLER_TYPES } from 'constants/index';
import Loader from 'components/ui-kit/Loader/index';
import { useParams, Navigate } from "react-router-dom/dist/index";
import NotFoundComponent from 'components/layout/404/index';
import { getAboutUsStart } from '../../redux-saga/redux/cms/index';
import { HeaderText } from './CmsPage.styles';

const CmsPage = () => {
  const { slug } = useParams()
  const dispatch = useDispatch()
  const { aboutUs, aboutUsLoading } = useSelector((state) => state.sportbook.cms);

  useEffect(() => {
    const element = document.getElementById('cms-container')
    element?.scrollIntoView({ block: 'start', behavior: 'smooth', inline: 'start' })
    if (slug) {
      dispatch(getAboutUsStart({ slug }));
    }
  }, [slug]);

  return (
    <div className='p-3' id='cms-container' style={{ scrollMarginTop: '75px', minHeight: "calc(100vh - 250px)" }}>
      {aboutUsLoading ?
        <Loader variant={LOADER_HANDLER_TYPES.page} /> :
        <>
          {aboutUs && aboutUs?.[0] ?
            <>
              <HeaderText>{aboutUs?.[0]?.title}</HeaderText>
              <div dangerouslySetInnerHTML={{ __html: aboutUs?.[0]?.content }} />
            </> :
            <NotFoundComponent />}
        </>
      }
    </div>
  )
}

export default CmsPage
