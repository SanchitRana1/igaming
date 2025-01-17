/* eslint-disable object-curly-spacing */
/* eslint-disable array-bracket-spacing */
/* eslint-disable import/order */
/* eslint-disable computed-property-spacing */
/* eslint-disable template-curly-spacing */
import React from 'react';
import dayjs from 'dayjs';
import { Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import i18next from 'i18next';
import { useTranslation } from 'react-i18next';
import { DATE_FORMAT } from '../../../../constants';
import { CustomPrimaryButton } from '../../../../components/common-ui/CustomButtons/CustomButton';
import { SubmitLoaderWrapper } from '../style';
import { formatCurrency } from '../../../../helpers/helper';

const BonusTable = ({ bonuses, handleBonusClaim, claimingBonus }) => {
  const { t } = useTranslation();

  return (
    <>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>
              <Typography textAlign="left">{t('TRANSACTION.BONUS_NAME')}</Typography>
            </TableCell>
            <TableCell>
              <Typography textAlign="right">{t('TRANSACTION.BONUS_CURRENCY')}</Typography>
            </TableCell>
            <TableCell>
              <Typography textAlign="right">{t('TRANSACTION.AMOUNT_TO_WAGER')}</Typography>
            </TableCell>
            <TableCell>
              <Typography textAlign="left">{t('TRANSACTION.EXPIRY_DATE')}</Typography>
            </TableCell>
            <TableCell>
              <Typography textAlign="center">{t('TRANSACTION.STATUS')}</Typography>
            </TableCell>

            <TableCell>
              <Typography textAlign="center">{t('TRANSACTION.ACTION')}</Typography>
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {bonuses?.map((item) => (
            <TableRow key={item?.userBonusId}>
              <TableCell>
                <Typography textAlign="left">{item?.bonus?.promotionTitle?.[i18next?.language] || '-'}</Typography>
              </TableCell>
              <TableCell>
                <Typography textAlign="right">{item?.currencyCode || '-'}</Typography>
              </TableCell>
              <TableCell>
                <Typography textAlign="right">{`${formatCurrency(item?.amountToWager)} ${item?.currencyCode}`}</Typography>
              </TableCell>
              <TableCell>
                <Typography textAlign="left">
                  {item?.expireAt ? dayjs(item?.expireAt).format(`${DATE_FORMAT} HH:mm:ss`) : '-'}
                </Typography>
              </TableCell>
              <TableCell>
                <Typography
                  textAlign="left"
                  className={item?.status?.toLowerCase()?.includes('claiming') ? 'text-green' : ''}
                  color="red"
                >
                  {item?.status || '-'}
                </Typography>
              </TableCell>

              {item?.status?.toLowerCase()?.includes('claiming') ? (
                <TableCell>
                  <Typography textAlign="center">
                    <CustomPrimaryButton
                      fullWidth
                      disabled={claimingBonus === Number(item?.userBonusId)}
                      onClick={() => handleBonusClaim(item)}
                    >
                      {claimingBonus === Number(item?.userBonusId) ? <SubmitLoaderWrapper /> : t('COMMON.CLAIM')}
                    </CustomPrimaryButton>
                  </Typography>
                </TableCell>
              ) : (
                <Typography textAlign="center">-</Typography>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {/* <CustomDialog
        dialogOpen={openClaimForm}
        handleDialogClose={(event, reason) => {
          if (reason === 'backdropClick') {
            return;
          }
          setOpenClaimForm(false);
        }}
        aria-labelledby="customized-dialog-title"
      >
        <ClaimForm bonusData={bonusData} from="bonus" />
      </CustomDialog> */}
    </>
  );
};

export default BonusTable;
