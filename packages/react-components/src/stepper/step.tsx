import React from 'react';
import { TickIcon } from '@sparrowengg/twigs-react-icons';
import { styled } from '../stitches.config';
import { Flex } from '../flex';
import { Text } from '../text';

const StyledContainer = styled(Flex, {
  gap: '$4',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: '$7',
  backgroundColor: '$bg.accent.subtle',
  borderBottomStyle: 'solid',
  borderBottomWidth: '$xs',
  borderColor: '$border.accent.subtle'
});

const StyledCounter = styled(Text, {
  height: '$5',
  width: '$5',
  borderWidth: '$xs',
  borderStyle: 'solid',
  borderColor: '$border.neutral.strong',
  borderRadius: '$round',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
});

const StyledStep = styled('button', {
  background: 'transparent',
  border: 'none',
  borderBottomStyle: 'solid',
  borderBottomWidth: '$xs',
  borderColor: 'transparent',
  height: '$11',
  display: 'flex',
  gap: '$4',
  alignItems: 'center',
  justifyContent: 'center',
  color: '$text.disabled',
  fontWeight: '$7',
  padding: '0px !important',
  [`& ${StyledCounter}`]: {
    fontSize: '$xs'
  },
  variants: {
    active: {
      true: {
        borderColor: '$border.accent.strong',
        color: '$text.accent.default',
        [`& ${StyledCounter}`]: {
          borderColor: '$border.accent.strong',
          fontWeight: '$7'
        }
      }
    },
    completed: {
      true: {
        color: '$text.muted',
        [`& ${StyledCounter}`]: {
          backgroundColor: '$bg.support.surface.emphasis',
          borderColor: '$bg.support.surface.emphasis',
          color: '$icon.on-color'
        }
      }
    },
    cursor: {
      pointer: {
        cursor: 'pointer'
      },
      default: {
        cursor: 'default'
      }
    }
  }
});

type StepperCountProps = {
  completed: boolean;
  label: number;
};

const StepperCount = ({ completed, label }: StepperCountProps) => {
  return (
    <StyledCounter>
      {completed ? <TickIcon size={14} color="currentColor" /> : label}
    </StyledCounter>
  );
};

export const Step = StyledStep;
export const Container = StyledContainer;
export { StepperCount };
