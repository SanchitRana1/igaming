import pako from 'pako';

export default function decompressSocketData(compressed) {
  const decompressed = pako.inflate(compressed[1], { to: 'string' });
  const obj = JSON.parse(decompressed);
  return obj;
}

export const decodeSocketData = (value) => {
  try {
    if (value?.byteLength > 1) {
      const parseData = pako.inflate(value, { to: 'string' });
      const result = JSON.parse(parseData);
      return result;
    }
  } catch (err) {
    console.log(err);
  }
  return {};
};
