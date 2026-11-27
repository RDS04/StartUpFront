import React from 'react';
import { ThemedInvitation } from '../shared/ThemedInvitation';
import type { ThemedTemplateProps } from '../shared/types';
import { TEMPLATE_CONFIG } from './data';

export type { ThemedTemplateProps };

export const JavaneseBatikTemplate: React.FC<ThemedTemplateProps> = (props) => {
  return <ThemedInvitation config={TEMPLATE_CONFIG} {...props} />;
};

export default JavaneseBatikTemplate;
