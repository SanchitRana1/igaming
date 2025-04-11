import { useSelector } from 'react-redux';
import { oddConvertor } from '../../../../helpers/sportsBookHelper';

const OutcomePrice = ({ oddValue }) => {
  const oddFormat = useSelector((state) => state.UI.oddFormat);
  const oddConverted = oddConvertor(oddFormat, oddValue);

  return oddConverted || '';
};

export default OutcomePrice;
