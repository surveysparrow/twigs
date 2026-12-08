import React from 'react';
import { ComponentMeta, ComponentStory } from '@storybook/react';
import { Grid } from '../grid';
import { Box } from '../../box';

export default {
  component: Grid,
  title: 'Layout/Grid',
  argTypes: {
    gap: {
      defaultValue: [20, 20]
    }
  }
} as ComponentMeta<typeof Grid>;

const Template: ComponentStory<typeof Grid> = (args) => (
  <Grid {...args}>
    <Box
      css={{
        height: 100,
        backgroundColor: '$bg.attention.default'
      }}
    />
    <Box
      css={{
        height: 100,
        backgroundColor: '$bg.negative.default'
      }}
    />
    <Box
      css={{
        height: 100,
        backgroundColor: '$bg.positive.default'
      }}
    />
  </Grid>
);
export const Default = Template.bind({});
