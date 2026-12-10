import React from 'react';
import { Box } from '../box';

export default {
  component: Box,
  title: 'Layout/Box'
};

const Template = (args) => (
  <Box
    {...args}
    css={{
      backgroundColor: '$bg.neutral.surface.strong',
      color: '$text.inverse',
      height: '200px',
      width: '300px',
      p: 8
    }}
  >
    This is a box
  </Box>
);
export const Default = Template.bind({});
