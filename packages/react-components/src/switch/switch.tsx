import React, { ComponentProps } from 'react';
import * as SwitchPrimitive from '@radix-ui/react-switch';
import { styled } from '../stitches.config';

const StyledThumb = styled(SwitchPrimitive.Thumb, {
  display: 'block',
  backgroundColor: '$bg.neutral.surface.default',
  borderRadius: '$pill',
  width: '$3',
  height: '$3',
  transition: 'transform 150ms',
  transform: 'translateX(1px)',
  willChange: 'transform',
  '&[data-state="checked"]': {
    transform: 'translateX(15px)'
  }
});

const StyledSwitch = styled(SwitchPrimitive.Root, {
  all: 'unset',
  boxSizing: 'border-box',
  cursor: 'pointer',
  backgroundColor: '$bg.neutral.surface.emphasis',
  borderRadius: '$pill',
  position: 'relative',
  WebkitTapHighlightColor: 'transparent',
  transition: 'all $transitions$2, outline 0s, outline-offset 0s',
  '&:focus-visible': {
    outlineWidth: '2px',
    outlineStyle: 'solid',
    outlineColor: '$border.control.focus',
    outlineOffset: '2px'
  },
  '&[data-disabled]': {
    opacity: 0.4,
    cursor: 'not-allowed'
  },
  '&[data-state="checked"]': {
    backgroundColor: '$bg.brand.surface.default'
  },
  variants: {
    size: {
      sm: {
        width: '$7',
        height: '14px'
      },
      md: {
        width: '$10',
        height: '$5',
        [`& ${StyledThumb}`]: {
          width: '18px',
          height: '18px',
          '&[data-state="checked"]': {
            transform: 'translateX(21px)'
          }
        }
      }
    }
  },
  defaultVariants: {
    size: 'sm'
  }
});

type OmitProps = 'onCheckedChange' | 'onChange';

export type SwitchProps = {
  disabled?: boolean;
  checked?: boolean;
  // eslint-disable-next-line no-unused-vars
  onChange?: (checked: boolean) => void;
  required?: boolean;
} & Omit<ComponentProps<typeof StyledSwitch>, OmitProps>;

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  ({
    checked, disabled, onChange, required, ...rest
  }, ref) => {
    return (
      <StyledSwitch
        ref={ref}
        disabled={disabled}
        checked={checked}
        required={required}
        onCheckedChange={onChange}
        {...rest}
      >
        <StyledThumb />
      </StyledSwitch>
    );
  }
);
export const SwitchThumb = StyledThumb;
