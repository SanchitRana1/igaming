export const getLocalStorage = (itemKey) => JSON.parse(localStorage.getItem(itemKey));

export const setLocalStorage = (itemKey, data) => {
  localStorage.setItem(itemKey, JSON.stringify(data));
};

export const removeLocalStorage = (itemKey) => localStorage.removeItem(itemKey);
