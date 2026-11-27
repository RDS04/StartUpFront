import React from 'react';
import { WisudaThemedInvitation } from '../shared/WisudaThemedInvitation';
import type { WisudaThemedProps } from '../shared/types';
import { TEMPLATE_CONFIG } from './data';

export const WisudaTemplate96: React.FC<WisudaThemedProps> = (props) => {
  return <WisudaThemedInvitation config={TEMPLATE_CONFIG} {...props} />;
};

export default WisudaTemplate96;
