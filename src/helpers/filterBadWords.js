// /* eslint-disable computed-property-spacing */
// // eslint-disable-next-line import/no-extraneous-dependencies
// import Filter from 'bad-words';

// export default class FilterHacked extends Filter {
//   cleanHacked(string) {
//     try {
//       return this.clean(string);
//     } catch {
//       const joinMatch = this.splitRegex.exec(string);
//       const joinString = (joinMatch && joinMatch[0]) || '';
//       return string
//         .split(this.splitRegex)
//         .map((word) => (this.isProfane(word) ? this.replaceWord(word) : word))
//         .join(joinString);
//     }
//   }
// }
