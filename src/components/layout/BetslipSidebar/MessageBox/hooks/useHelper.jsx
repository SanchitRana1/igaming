/* eslint-disable computed-property-spacing */
/* eslint-disable array-bracket-spacing */
/* eslint-disable template-curly-spacing */
/* eslint-disable react/no-danger */
import React from 'react';

const useHelper = () => {
  const getHighlightedMention = (text) => {
    const pattern = /\B@[a-z0-9_-]+/gi;
    const mentions = text.match(pattern);
    const lines = text?.split(/\r?\n/);

    const checkStyle = (textIn, arrayStr) => {
      const isMention = arrayStr?.filter((a) => a === textIn);
      if (isMention?.length > 0) return { color: '#00DAEA' };
      return {};
    };

    return (
      <span>
        {' '}
        {lines?.map((line) => (
          <span key={line}>
            <span
              style={checkStyle(line, mentions)}
              dangerouslySetInnerHTML={{
                __html: line.replace(/\B@[a-z0-9_-]+/gi, (match) => `<span style="color: #00DAEA">${match}</span>`),
              }}
            />
          </span>
        ))}{' '}
      </span>
    );
  };

  const replaceMentionWithValue = (str, getUserIds = false) => {
    let newStr = str;
    const userIds = [];
    const nameAvailable = newStr.match(/((.)\[([^[]*)]\(([^(^)]*)\))/g);

    if (nameAvailable?.length) {
      for (let i = 0; i < nameAvailable?.length; i += 1) {
        const arr = newStr.match(/((.)\[([^[]*)]\(([^(^)]*)\))/i);
        const newName = arr[3];
        userIds.push(Number(arr[4]));
        // eslint-disable-next-line template-curly-spacing
        newStr = newStr.replace(/((.)\[([^[]*)]\(([^(^)]*)\))/i, `@${newName} `);
      }
    }
    if (getUserIds) {
      return userIds;
    }
    return newStr;
  };
  return { getHighlightedMention, replaceMentionWithValue };
};

export default useHelper;
