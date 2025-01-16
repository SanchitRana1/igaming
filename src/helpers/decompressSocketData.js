import pako from 'pako';

export default function decompressSocketData(compressed) {
  const decompressed = pako.inflate(compressed[ 1 ], { to: 'string' });
  const obj = JSON.parse(decompressed);
  return obj;
}
