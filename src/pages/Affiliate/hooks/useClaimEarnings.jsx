import { useCallback, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { fetchCryptoAmountStart, claimAffiliateEarningsStart } from '../../../redux-saga/affiliate/affiliate.redux';
import { formatCurrencyWithComma } from '../../../helpers/helper';

const useClaimEarnings = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const affiliateState = useSelector((state) => state.affiliate || {});
  const { cryptoAmount, fetchCryptoAmountLoading, claimAffiliateEarningsLoading } = affiliateState;
  const earnings = useSelector((state) => state.affiliate?.earnings);

  const fetchCryptoAmount = useCallback(
    (currencyCode, usdAmount) => {
      if (currencyCode && usdAmount !== undefined && usdAmount !== null) {
        dispatch(
          fetchCryptoAmountStart({
            currencyCode: currencyCode.toLowerCase(),
            usdAmount,
          })
        );
      }
    },
    [dispatch]
  );

  const claimEarnings = useCallback(
    (currencyCode, amount, currencyId) => {
      if (currencyCode && amount && currencyId) {
        dispatch(
          claimAffiliateEarningsStart({
            currencyCode: currencyCode.toLowerCase(),
            amount,
            currencyId,
          })
        );
      }
    },
    [dispatch]
  );
  const col = useMemo(
    () => [
      { mapTo: 'id', col: 'Id', alignment: 'left' },
      { mapTo: 'primaryCurrencyCode', col: 'Currency Code', alignment: 'left' },
      { mapTo: 'amount', col: 'Amount', alignment: 'left' },
    ],
    []
  );

  const columns = useMemo(
    () =>
      col.map((el) => ({
        id: el?.mapTo?.toLowerCase(),
        label: <Typography textAlign={el?.alignment}>{t(el?.col)}</Typography>,
      })),
    [col, t]
  );

  const data =
    earnings?.earnings?.rows?.length &&
    earnings?.earnings?.rows?.map((Earning) => {
      const obj = {};
      col.forEach((el) => {
        let val = '';
        switch (el?.mapTo) {
          case 'id':
            val = Earning?.id || '';
            break;
          case 'primaryCurrencyCode':
            val = Earning?.primaryCurrencyCode?.toUpperCase() || '-';
            break;
          case 'amount': {
            val = (
              <Box display="flex" alignItems="center" gap={0.5}>
                <Typography component="span">
                  {formatCurrencyWithComma(Number(Earning?.amount || '0.0').toFixed(2))}
                </Typography>
              </Box>
            );
            break;
          }
          default:
            val = Earning[el?.mapTo] || '-';
        }
        obj[el.mapTo.toLowerCase()] = val;
      });
      return obj;
    });

  return {
    cryptoAmount,
    fetchCryptoAmountLoading,
    claimAffiliateEarningsLoading,
    fetchCryptoAmount,
    claimEarnings,
    columns,
    data,
  };
};

export default useClaimEarnings;
