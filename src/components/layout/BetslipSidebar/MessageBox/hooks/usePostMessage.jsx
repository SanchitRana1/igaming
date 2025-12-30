/* eslint-disable consistent-return */
/* eslint-disable template-curly-spacing */
/* eslint-disable array-bracket-spacing */
/* eslint-disable computed-property-spacing */
import { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import Decimal from 'decimal.js-light';
import i18next from 'i18next';
import { debounce } from '@mui/material';
import notify from '../../../../../helpers/notify.helpers';
import {
  // getUserListStart,
  sendNewMessageStart,
} from '../../../../../redux-saga/chatbox/chatbox.redux';
import { getUsersList } from '../../../../../network/services/chatbox.service';
import { notifyError } from '../../../../../helpers/helper';
// import FilterHacked from '../../../../../helpers/filterBadWords';

const usePostMessage = () => {
  // const customFilter = new FilterHacked();
  // customFilter.removeWords('hells', 'sadist', 'hell');
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const inputRef = useRef();
  const fileInputRef = useRef(null);
  const [message, setMessage] = useState('');
  const [
    messageContainsBadWords,
    // eslint-disable-next-line no-unused-vars
    setMessageContainsBadWords,
  ] = useState(false);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [fetchUserLoading, setFetchUserLoading] = useState(false);
  const [showEmojiPickerr, setShowEmojiPickerr] = useState(false);
  const { userData, canChat, canChatLoading, canChatErrorMessage, totalAmountWagered } = useSelector(
    (state) => state.user
  );
  const [placeholder, setPlaceholder] = useState('');
  const [fieldDisable, setFieldDisable] = useState(true);
  const {
    sendMessageSuccess,
    isMessageSendingInProgress,
    fileValidationSize,
    supportedMessageLength,
    minWagerAmountToSendMessage,
  } = useSelector((state) => state.chatbox);

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popper' : '';

  const handleClick = (event) => {
    setShowEmojiPickerr(!anchorEl);
    setAnchorEl(anchorEl ? null : event?.currentTarget || null);
  };

  useEffect(() => {
    if (!userData) {
      setFieldDisable(true);
      setPlaceholder('Please login to chat!');
    } else if (!userData?.isChat || !canChat) {
      setFieldDisable(true);
      if (canChatLoading) {
        setPlaceholder('Please wait...');
      } else {
        // eslint-disable-next-line no-lonely-if
        if (Number(minWagerAmountToSendMessage) > Number(totalAmountWagered)) {
          setPlaceholder(
            canChatErrorMessage ||
              `Wager $${new Decimal(parseFloat(minWagerAmountToSendMessage)).minus(parseFloat(totalAmountWagered)).toFixed(2)} more to chat`
          );
        }
      }
    } else {
      setFieldDisable(false);
      setPlaceholder('Type in to send!');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userData, canChat, canChatLoading, minWagerAmountToSendMessage, canChatErrorMessage]);

  useEffect(() => {
    if (sendMessageSuccess) {
      setMessage('');
      setFile('');
      // setPreview(null);
    }
  }, [sendMessageSuccess]);

  const fetchUserList = async (search, callback) => {
    try {
      const data = await getUsersList({ search });
      if (data?.result) {
        const userNameList = data.result?.map((user) => ({
          id: user?.id,
          display: `${user?.username}`,
        }));
        if (callback) {
          setFetchUserLoading(false);
          callback(userNameList);
        }
      }
    } catch (error) {
      notifyError(error);
      return [];
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const fetchData = useCallback(
    debounce((searchValue, callback) => {
      fetchUserList(searchValue, callback);
    }, 500),
    []
  );

  const onEmojiClick = (event) => {
    setMessage((prevInput) => `${prevInput}${event?.emoji}`);
    inputRef?.current?.focus();
  };

  useEffect(() => {
    let timer = null;
    if (inputRef.current) {
      inputRef.current.disabled = isMessageSendingInProgress;
    }
    if (!isMessageSendingInProgress) {
      timer = setTimeout(() => {
        inputRef?.current?.focus();
      }, 200);
    }
    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [isMessageSendingInProgress]);

  const handleSendMessage = () => {
    if (isMessageSendingInProgress) {
      return;
    }
    if (!userData) {
      notify('ERROR', t('pleaseLoginToSendMessage'));
    } else if (messageContainsBadWords) {
      notify('ERROR', t('profaneWordsDetected'));
      return;
    } else if (!userData?.isChat) {
      notify(
        'ERROR',
        `You need to spend atleast $${new Decimal(parseFloat(minWagerAmountToSendMessage)).minus(parseFloat(totalAmountWagered)).toFixed(2)} USD to send messages!`
      );
    } else {
      if (!message?.trim()?.length && !file) {
        return;
      }

      const data = {
        textMessage: message?.trim(),
        file,
        language: i18next?.language || 'en',
        ownerId: Number(userData?.id),
        username: userData?.username,
        fileSize: fileValidationSize,
        preview,
      };
      dispatch(sendNewMessageStart(data));
      setPreview(null);
    }
    handleClick();
  };

  const handleFileIconClick = () => {
    fileInputRef.current.click();
  };

  const handleKeyDownForInput = (e) => {
    if (e.key === 'Enter' && e.shiftKey) {
      e.preventDefault();
      setMessage(`${message}\n`); // inserting new line
    } else if (e.key === 'Enter') {
      e.preventDefault();
      inputRef.current.focus();
      handleSendMessage();
    }
  };

  const handleMessageInput = (e) => {
    if (e?.target?.value && e?.target?.value?.length > Number(supportedMessageLength)) {
      notify(
        'ERROR',
        `Oops! Seems like your message is too long, maximum allowed message length is -
      ${supportedMessageLength} characters.`
      );
      return;
    }
    // if (e?.target?.value) {
    //   if (e?.target?.value !== customFilter?.cleanHacked(e?.target?.value)) {
    //     notify('ERROR', 'Warning: Profane words detected!');
    //     setMessageContainsBadWords(true);
    //   } else {
    //     setMessageContainsBadWords(false);
    //   }
    //   setMessage(customFilter?.cleanHacked(e?.target?.value));
    // }
    // else
    setMessage('');
    inputRef?.current?.focus();
  };

  const handleFileUpload = (event) => {
    const selectedFile = event?.target?.files[0];
    // const fileSizeInMB = selectedFile.size / (1024 * 1024); // Convert to MB
    if (selectedFile.size >= Number(fileValidationSize)) {
      notify(
        'ERROR',
        `File size must me less than ${new Decimal(fileValidationSize).dividedBy(new Decimal(1024).times(1024))} MB!`
      );
      return;
    }
    setFile(selectedFile);
    if (selectedFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(selectedFile);
    } else {
      setPreview(null);
    }
  };

  const handleClearClick = () => {
    setFile(null);
    setPreview(null);
  };

  return {
    handleSendMessage,
    message,
    showEmojiPickerr,
    inputRef,
    fileInputRef,
    onEmojiClick,
    handleFileUpload,
    handleFileIconClick,
    handleClearClick,
    preview,
    file,
    handleMessageInput,
    handleKeyDownForInput,
    isMessageSendingInProgress,
    fetchData,
    id,
    handleClick,
    open,
    anchorEl,
    fetchUserLoading,
    setFetchUserLoading,
    placeholder,
    fieldDisable,
  };
};
export default usePostMessage;
