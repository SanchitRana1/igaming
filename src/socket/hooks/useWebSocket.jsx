import { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { openErrorToaster } from '../../network/interceptors/handlers/toaster.helpers';

const useWebSocket = (url, handleData, token) => {
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState('');
  const socket = useRef(null);

  // Event handler for successful connection
  const handleConnected = () => {
    setIsConnected(true);
  };

  // Event handler for socket errors
  const handleError = (err) => {
    setError(err || `Failed to connect socket on ${url}`);
  };

  // Disconnect the socket
  const disconnectSocket = () => {
    if (socket.current) {
      socket.current.close();
    }
  };

  // Reconnect socket manually
  const connectSocket = () => {
    disconnectSocket();
    if (socket.current) {
      socket.current.connect();
    }
  };

  // Handle socket disconnection
  const handleDisconnect = (reason) => {
    setIsConnected(false);
    if (reason === 'io server disconnect') {
      connectSocket(); // reconnect manually if server disconnected
    }
  };

  // Initialize socket connection
  const startConnection = () => {
    if (!url) return;

    try {
      const newSocket = io(url, {
        transports: ['websocket'],
        auth: token ? { 'access-token': token } : {},
      });

      newSocket.on('connect', handleConnected);
      newSocket.onAny(handleData); // listen for all events if handler provided
      newSocket.on('error', handleError);
      newSocket.on('connect_error', handleError);
      newSocket.on('disconnect', handleDisconnect);

      socket.current = newSocket;
      window.privateSocket = newSocket; // optional global access
    } catch (er) {
      openErrorToaster({
        message: `Unable to connect ${url}, ${er?.message}`,
      });
    }
  };

  // Effect: start connection when URL or token changes
  useEffect(() => {
    startConnection();

    return () => {
      disconnectSocket();
    };
  }, [url, token]);

  // Function to send a message through the socket
  const sendMessage = (message) => {
    if (isConnected && socket.current) {
      socket.current.send(JSON.stringify(message));
    } else {
      setError(`Socket not connected. Message not sent: ${JSON.stringify(message)}`);
    }
  };

  // Function to subscribe to a specific event
  const subscribe = (eventName, callback) => {
    if (socket.current) {
      socket.current.on(eventName, callback);
    }
  };

  // Function to unsubscribe from a specific event
  const unsubscribe = (eventName, callback) => {
    if (socket.current) {
      socket.current.off(eventName, callback);
    }
  };

  // Function to emit event with data
  const emit = (eventName, data) => {
    if (socket.current) {
      socket.current.emit(eventName, data);
    } else {
      setError('Socket not connected. Cannot emit: ', eventName);
    }
  };

  return {
    socket,
    isConnected,
    error,
    sendMessage,
    connectSocket,
    disconnectSocket,
    subscribe,
    unsubscribe,
    emit,
  };
};

export default useWebSocket;
