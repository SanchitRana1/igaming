// /* eslint-disable template-curly-spacing */
// /* eslint-disable array-bracket-spacing */
// import React, { useEffect, useRef, useState } from 'react';
// import { useSelector } from 'react-redux';
// import Message from './Message';
// import { generateRandomKey } from '../../../../utils/helper';

// const NewMessages = () => {
//   const [newChats, setNewChats] = useState([]);
//   const newMessageByWS = useSelector((state) => state.chatbox.newMessageByWS);
//   console.log(newMessageByWS, "newMessageByWS")
//   const messagesEndRef = useRef();

//   // Function to scroll chat to latest
//   const scrollToLastMsg = () => {
//     const lastChildElement = messagesEndRef.current?.lastElementChild;
//     lastChildElement?.scrollIntoView({ behavior: "smooth" });
//   };

//   useEffect(() => {
//     if (Object.keys(newMessageByWS)?.length) {
//       messagesEndRef.current = null;
//       setNewChats((prev) => [...prev, newMessageByWS]);
//     }
//   }, [newMessageByWS]);

//   useEffect(() => {
//     scrollToLastMsg();
//   }, [newChats]);

//   return (
//     <div ref={messagesEndRef}>
//       {newChats?.map((chat) => (
//         <Message chat={chat} key={generateRandomKey()} />
//       ))}
//       {/* <div ref={messagesEndRef} /> */}
//     </div>
//   );
// };

// export default NewMessages;
