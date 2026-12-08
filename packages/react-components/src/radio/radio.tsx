import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import React, {
  ComponentProps,
  useId
} from 'react';
import { Flex } from '../flex';
import { styled } from '../stitches.config';

const StyledRadioGroup = styled(RadioGroupPrimitive.Root, {
  display: 'flex',
  flexDirection: 'column',
  gap: '$2'
});

const StyledRadio = styled(RadioGroupPrimitive.Item, {
  all: 'unset',
  boxSizing: 'border-box',
  backgroundColor: '$bg.neutral.surface.default',
  borderRadius: '$round',
  border: '$borderWidths$xs solid $border.neutral.emphasis',
  transition: 'all $transitions$2, outline 0s, outline-offset 0s',

  '&:disabled': {
    cursor: 'not-allowed',
    opacity: 0.4
  },

  '&:hover:not(:disabled)': { borderColor: '$border.control.hover' },
  '&:focus-visible': {
    borderColor: '$border.control.hover',
    outlineWidth: '2px',
    outlineStyle: 'solid',
    outlineColor: '$border.control.focus',
    outlineOffset: '2px'
  },
  // a checked radio keeps its border while hovered or focused
  '&[data-state="checked"], &[data-state="checked"]:hover:not(:disabled), &[data-state="checked"]:focus-visible': {
    borderColor: '$border.support.strong'
  },
  '&[data-disabled]': {
    cursor: 'not-allowed'
  },
  variants: {
    size: {
      md: {
        width: '$5',
        height: '$5',
        '& span::after': {
          width: '$3',
          height: '$3'
        }
      },
      sm: {
        width: '$4',
        height: '$4',
        '& span::after': {
          width: '$2',
          height: '$2'
        }
      }
    }
  },
  defaultVariants: {
    size: 'sm'
  }
});

const StyledIndicator = styled(RadioGroupPrimitive.Indicator, {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  height: '100%',
  position: 'relative',
  '&::after': {
    content: '""',
    display: 'block',
    borderRadius: '$round',
    backgroundColor: '$bg.support.surface.default'
  }
});

type OmitProps = 'onValueChange' | 'onChange';

type RadioRootProps = {
  // eslint-disable-next-line no-unused-vars
  onChange?: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
  children: React.ReactNode | React.ReactNode[];
} & Omit<ComponentProps<typeof StyledRadioGroup>, OmitProps>;

export const RadioGroup = React.forwardRef<
  React.ElementRef<typeof StyledRadioGroup>,
  RadioRootProps
>(({
  onChange, disabled, required, children, ...rest
}, ref) => {
  return (
    <StyledRadioGroup
      ref={ref}
      onValueChange={onChange}
      disabled={disabled}
      required={required}
      {...rest}
    >
      {children}
    </StyledRadioGroup>
  );
});

const StyledLabelContainer = styled('label', {
  display: 'inline-flex',
  paddingInlineStart: '$4'
});

export type RadioProps = {
  disabled?: boolean;
  required?: boolean;
  containerRef?: React.Ref<HTMLDivElement>;
} & Omit<ComponentProps<typeof StyledRadio>, OmitProps>;

export const Radio = React.forwardRef<
  React.ElementRef<typeof StyledRadio>,
  RadioProps
>(({
  disabled, value, required, children, id, containerRef, ...rest
}, ref) => {
  const generatedId = useId();
  const uniqueId = id || generatedId;

  return (
    <Flex alignItems="center" ref={containerRef as any}>
      <StyledRadio
        ref={ref}
        disabled={disabled}
        required={required}
        value={value}
        id={uniqueId}
        {...rest}
      >
        <StyledIndicator />
      </StyledRadio>
      {children && (
        <StyledLabelContainer htmlFor={uniqueId}>
          {children}
        </StyledLabelContainer>
      )}
    </Flex>
  );
});
