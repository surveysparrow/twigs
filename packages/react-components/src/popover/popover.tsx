import * as PopoverPrimitive from '@radix-ui/react-popover';
import { keyframes, styled } from '../stitches.config';

const slideUpAndFade = keyframes({
  '0%': { opacity: 0, transform: 'translateY(-2px)' },
  '100%': { opacity: 1, transform: 'translateY(0)' }
});

const slideRightAndFade = keyframes({
  '0%': { opacity: 0, transform: 'translateX(2px)' },
  '100%': { opacity: 1, transform: 'translateX(0)' }
});

const slideDownAndFade = keyframes({
  '0%': { opacity: 0, transform: 'translateY(2px)' },
  '100%': { opacity: 1, transform: 'translateY(0)' }
});

const slideLeftAndFade = keyframes({
  '0%': { opacity: 0, transform: 'translateX(-2px)' },
  '100%': { opacity: 1, transform: 'translateX(0)' }
});

export const PopoverContent = styled(PopoverPrimitive.Content, {
  padding: '$4',
  width: 260,
  zIndex: 100,
  borderRadius: '$md',
  backgroundColor: '$bg.neutral.surface.default',
  animationDuration: '400ms',
  boxShadow:
    '0px 8px 12px 0px $colors$shadow.subtle, 0px 2px 5px 0px $colors$shadow.subtle, 0px 1px 1px 0px $colors$shadow.subtle',
  border: '0.5px solid $colors$border.neutral.default',
  animationTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
  willChange: 'transform, opacity',
  '&[data-state="open"]': {
    '&[data-side="top"]': { animationName: slideDownAndFade },
    '&[data-side="right"]': { animationName: slideLeftAndFade },
    '&[data-side="bottom"]': { animationName: slideUpAndFade },
    '&[data-side="left"]': { animationName: slideRightAndFade }
  }
});

export const PopoverArrow = styled(PopoverPrimitive.Arrow, {
  fill: '$bg.neutral.surface.default'
});

export const PopoverClose = styled(PopoverPrimitive.Close, {
  all: 'unset',
  fontFamily: 'inherit',
  position: 'absolute',
  top: 5,
  right: 5
});

export const { PopoverTrigger } = PopoverPrimitive;
export const Popover = PopoverPrimitive.Root;
export const PopoverPortal = PopoverPrimitive.Portal;
export const PopoverAnchor = PopoverPrimitive.Anchor;
