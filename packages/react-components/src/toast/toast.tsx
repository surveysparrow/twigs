import React, { FunctionComponent, ReactElement } from 'react';
import * as ToastPrimitive from '@radix-ui/react-toast';
import {
  AlertFillIcon, TickCircleFillIcon,
  InfoFillIcon, CloseIcon
} from '@sparrowengg/twigs-react-icons';
import { CircleLoader } from '../loader/circle';
import { styled, keyframes } from '../stitches.config';
import { Flex } from '../flex';
import { Box } from '../box';
import { Tooltip, TooltipProvider } from '../tooltip';

const StyledTickIcon = styled(TickCircleFillIcon);
const StyledErrorIcon = styled(AlertFillIcon);
const StyledWarningIcon = styled(InfoFillIcon);

const hide = keyframes({
  '0%': { opacity: 1 },
  '100%': { opacity: 0 }
});

const slideInFromRight = keyframes({
  from: { transform: 'translateX(calc(100% + $space$12))' },
  to: { transform: 'translateX(0)' }
});

const slideInFromLeft = keyframes({
  from: { transform: 'translateX(calc(-100% + $space$12))' },
  to: { transform: 'translateX(0)' }
});

const slideInFromTop = keyframes({
  from: { transform: 'translateY(calc(-100% + $space$12))' },
  to: { transform: 'translateY(0)' }
});

const slideInFromBottom = keyframes({
  from: { transform: 'translateY(calc(100% + $space$12))' },
  to: { transform: 'translateY(0)' }
});

const swipeOutToRight = keyframes({
  from: { transform: 'translateX(var(--radix-toast-swipe-end-x))' },
  to: { transform: 'translateX(100vw)' }
});

const swipeOutToLeft = keyframes({
  from: { transform: 'translateX(var(--radix-toast-swipe-end-x))' },
  to: { transform: 'translateX(-100vw)' }
});

const swipeOutToTop = keyframes({
  from: { transform: 'translateY(var(--radix-toast-swipe-end-y))' },
  to: { transform: 'translateY(-100vh)' }
});

const swipeOutToBottom = keyframes({
  from: { transform: 'translateY(var(--radix-toast-swipe-end-y))' },
  to: { transform: 'translateY(100vh)' }
});

const StyledViewport = styled(ToastPrimitive.Viewport, {
  position: 'fixed',
  display: 'flex',
  flexDirection: 'column',
  gap: '$space$5',
  minWidth: 400,
  maxWidth: '100vw',
  margin: 0,
  listStyle: 'none',
  zIndex: 99999999,
  outline: 'none',
  '& li': {
    '@media (prefers-reduced-motion: no-preference)': {
      '&[data-swipe-direction="up"], &[data-swipe-direction="down"]': {
        '&[data-swipe="move"]': {
          transform: 'translateY(var(--radix-toast-swipe-move-y))'
        },
        '&[data-swipe="cancel"]': {
          transform: 'translateY(0)',
          transition: 'transform 200ms ease-out'
        }
      },
      '&[data-swipe-direction="up"]': {
        '&[data-swipe="end"]': {
          animation: `${swipeOutToTop} 150ms ease-out`
        }
      },
      '&[data-swipe-direction="down"]': {
        '&[data-swipe="end"]': {
          animation: `${swipeOutToBottom} 150ms ease-out`
        }
      },
      '&[data-swipe-direction="left"], &[data-swipe-direction="right"]': {
        '&[data-swipe="move"]': {
          transform: 'translateX(var(--radix-toast-swipe-move-x))'
        },
        '&[data-swipe="cancel"]': {
          transform: 'translateX(0)',
          transition: 'transform 200ms ease-out'
        }
      },
      '&[data-swipe-direction="left"]': {
        '&[data-swipe="end"]': {
          animation: `${swipeOutToLeft} 300ms ease-out`
        }
      },
      '&[data-swipe-direction="right"]': {
        '&[data-swipe="end"]': {
          animation: `${swipeOutToRight} 300ms ease-out`
        }
      }
    }
  },
  variants: {
    position: {
      'top-left': {
        top: '0',
        left: '0',
        paddingTop: '$12',
        paddingLeft: '$12',
        '& li': {
          '@media (prefers-reduced-motion: no-preference)': {
            '&[data-state="open"]': {
              animation: `${slideInFromLeft} 150ms cubic-bezier(0.16, 1, 0.3, 1)`
            }
          }
        }
      },
      'top-center': {
        top: '0',
        left: '50%',
        transform: 'translateX(-50%)',
        paddingTop: '$12',
        '& li': {
          '@media (prefers-reduced-motion: no-preference)': {
            '&[data-state="open"]': {
              animation: `${slideInFromTop} 150ms cubic-bezier(0.16, 1, 0.3, 1)`
            }
          }
        }
      },
      'top-right': {
        top: '0',
        right: '0',
        paddingTop: '$12',
        paddingRight: '$12',
        '& li': {
          '@media (prefers-reduced-motion: no-preference)': {
            '&[data-state="open"]': {
              animation: `${slideInFromRight} 150ms cubic-bezier(0.16, 1, 0.3, 1)`
            }
          }
        }
      },
      'bottom-left': {
        bottom: '0',
        left: '0',
        paddingBottom: '$12',
        paddingLeft: '$12',
        '& li': {
          '@media (prefers-reduced-motion: no-preference)': {
            '&[data-state="open"]': {
              animation: `${slideInFromLeft} 150ms cubic-bezier(0.16, 1, 0.3, 1)`
            }
          }
        }
      },
      'bottom-center': {
        bottom: '0',
        left: '50%',
        paddingBottom: '$12',
        transform: 'translateX(-50%)',
        '& li': {
          '@media (prefers-reduced-motion: no-preference)': {
            '&[data-state="open"]': {
              animation: `${slideInFromBottom} 150ms cubic-bezier(0.16, 1, 0.3, 1)`
            }
          }
        }
      },
      'bottom-right': {
        bottom: '0',
        right: '0',
        paddingBottom: '$12',
        paddingRight: '$12',
        '& li': {
          '@media (prefers-reduced-motion: no-preference)': {
            '&[data-state="open"]': {
              animation: `${slideInFromRight} 150ms cubic-bezier(0.16, 1, 0.3, 1)`
            }
          }
        }
      }
    }
  },
  defaultVariants: {
    position: 'bottom-center'
  }
});

const StyledIcon = styled(Flex, {
  gridArea: 'icon',
  width: '$6',
  height: '$6',
  alignItems: 'center',
  justifyContent: 'center'
});

type IconBaseProps = {
  children?: React.ReactNode;
  variant: string | undefined;
};

type IconProps = IconBaseProps & React.ComponentProps<typeof StyledIcon>;

const Icon = ({ children, variant = 'success', ...props }: IconProps) => {
  const iconMap = {
    default: () => <StyledTickIcon size={24} />,
    success: () => <StyledTickIcon size={24} />,
    error: () => <StyledErrorIcon size={24} />,
    warning: () => <StyledWarningIcon size={24} />
  };
  return variant === 'loading' ? (
    children || (
      <StyledIcon>
        <CircleLoader size="xl" color="accent" />
      </StyledIcon>
    )
  ) : (
    <StyledIcon {...props}>{children || <>{iconMap[variant]()}</>}</StyledIcon>
  );
};

const StyledTitle = styled(ToastPrimitive.Title, {
  fontWeight: '$7',
  lineHeight: '$sm',
  fontSize: '$sm'
});

const StyledDescription = styled(ToastPrimitive.Description, {
  gridArea: 'description',
  margin: 0,
  color: '$text.on-color',
  fontSize: '$sm'
});
const toastShadow = '0px 10px 20px 0px $colors$shadow.strong';

const overSurface = (token: string) => `linear-gradient($colors$${token}, $colors$${token}), $colors$bg.neutral.surface.default`;

const StyledToast = styled(ToastPrimitive.Root, {
  backgroundColor: '$bg.neutral.surface.strong',
  borderRadius: '$xl',
  display: 'flex',
  borderWidth: '.5px',
  borderStyle: 'solid',
  borderColor: '$border.support.default',
  padding: '$7 $8',
  overflow: 'hidden',
  '&:focus, &:active': {
    outline: 'none'
  },
  '&:focus-visible': {
    outlineWidth: '2px',
    outlineStyle: 'solid',
    outlineColor: '$border.control.focus',
    outlineOffset: '2px'
  },
  variants: {
    variant: {
      default: {
        background: overSurface('bg.accent.subtle'),
        boxShadow: toastShadow,
        [`& ${StyledIcon} svg`]: {
          color: '$icon.accent.default'
        },
        [`& ${StyledTitle}`]: {
          color: '$text.strong'
        },
        [`& ${StyledDescription}`]: {
          color: '$text.default'
        }
      },
      success: {
        background: '$bg.accent.strong',
        boxShadow: toastShadow,
        [`& ${StyledIcon} svg`]: {
          color: '$icon.on-color'
        },
        [`& ${StyledTitle}`]: {
          color: '$text.on-color'
        },
        [`& ${StyledDescription}`]: {
          color: '$text.on-color'
        }
      },
      error: {
        background: '$bg.negative.strong',
        boxShadow: toastShadow,
        [`& ${StyledIcon} svg`]: {
          color: '$icon.on-color'
        },
        [`& ${StyledTitle}`]: {
          color: '$text.on-color'
        },
        [`& ${StyledDescription}`]: {
          color: '$text.on-color'
        }
      },
      warning: {
        background: overSurface('bg.attention.subtle'),
        boxShadow: toastShadow,
        [`& ${StyledIcon} svg`]: {
          color: '$icon.attention.default'
        },
        // Temporary override: InfoFillIcon paints its "i" in a fixed amber in the icons package,
        // which cannot be read on the light circle of dark mode. Remove this rule once the icon cuts the "i" out
        // of the circle, as AlertFillIcon and TickCircleFillIcon already do.
        [`& ${StyledIcon} svg path[stroke], & ${StyledIcon} svg circle`]: {
          stroke: '$icon.inverse',
          fill: '$icon.inverse'
        },
        [`& ${StyledTitle}`]: {
          color: '$text.attention.default'
        },
        [`& ${StyledDescription}`]: {
          color: '$text.attention.default'
        }
      },
      loading: {
        background: overSurface('bg.accent.subtle'),
        borderColor: '$border.accent.default',
        borderRadius: '$xl',
        [`& ${StyledTitle}`]: {
          color: '$text.strong'
        },
        [`& ${StyledDescription}`]: {
          color: '$text.default'
        }
      }
    }
  },
  '@media (prefers-reduced-motion: no-preference)': {
    '&[data-state="closed"]': {
      animation: `${hide} 100ms ease-in`
    },
    '&[data-swipe="move"]': {
      transform: 'translateX(var(--radix-toast-swipe-move-x))'
    },
    '&[data-swipe="cancel"]': {
      transform: 'translateX(0)',
      transition: 'transform 200ms ease-out'
    }
  },
  defaultVariants: {
    variant: 'default'
  }
});

const StyledToastWrapper = styled(Box, {
  display: 'grid',
  minWidth: '100%',
  gridTemplateAreas: '"icon content action" "icon content action"',
  gridTemplateColumns: 'max-content auto max-content',
  columnGap: '$4',
  alignItems: 'center'
});

interface ToastBaseProps {
  children?: React.ReactNode;
  variant?: string;
  icon?: ReactElement;
  showCloseButton?: boolean;
}

export type ToastProps = ToastBaseProps &
  React.ComponentProps<typeof StyledToast>;

const ToastWrapper: FunctionComponent<ToastProps> = ({
  children,
  icon,
  variant = 'default',
  showCloseButton,
  ...props
}) => {
  return (
    <StyledToast data-testid="toast" variant={variant} {...props}>
      <StyledToastWrapper>
        <Icon variant={variant}>{icon && React.cloneElement(icon)}</Icon>
        {children}
        {showCloseButton && (
          <TooltipProvider>
            <Tooltip
              content="Close"
              css={{ zIndex: 100000000 }}
              sideOffset={4}
              delayDuration={0}
            >
              <StyledClose aria-label="Close" variant={variant}>
                <CloseIcon size={20} />
              </StyledClose>
            </Tooltip>
          </TooltipProvider>
        )}
      </StyledToastWrapper>
    </StyledToast>
  );
};

export type ToastProviderProps = React.ComponentProps<typeof StyledViewport> &
  ToastPrimitive.ToastProviderProps;

const Provider: FunctionComponent<ToastProviderProps> = ({
  duration,
  label,
  swipeDirection,
  swipeThreshold,
  children,
  ...rest
}: ToastProviderProps) => {
  return (
    <ToastPrimitive.Provider
      duration={duration}
      label={label}
      swipeDirection={swipeDirection}
      swipeThreshold={swipeThreshold}
    >
      {children}
      <StyledViewport {...rest} />
    </ToastPrimitive.Provider>
  );
};

const StyledContent = styled(Flex, {
  gridArea: 'content',
  height: '100%',
  flexDirection: 'column',
  justifyContent: 'center',
  gap: '$2',
  overflow: 'hidden'
});

type ContentBaseProps = {
  children: React.ReactNode;
};

type ContentProps = ContentBaseProps &
  React.ComponentProps<typeof StyledContent>;

const Content = ({ children, ...props }: ContentProps) => {
  return <StyledContent {...props}>{children}</StyledContent>;
};

const StyledAction = styled(ToastPrimitive.Action, {
  gridArea: 'action',
  padding: '0 $6',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'relative'
});

type ActionBaseProps = {
  children: React.ReactNode;
};

type ActionProps = ActionBaseProps & React.ComponentProps<typeof StyledAction>;

const Action = ({ children, ...props }: ActionProps) => {
  return (
    <StyledAction className="toast-actions" {...props}>
      {children}
    </StyledAction>
  );
};

const StyledClose = styled(ToastPrimitive.Close, {
  gridArea: 'action',
  display: 'flex',
  padding: '$1',
  border: 'none',
  cursor: 'pointer',
  borderRadius: '$sm',
  '&:focus, &:active': {
    outline: 'none'
  },
  '&:focus-visible': {
    outlineWidth: '2px',
    outlineStyle: 'solid',
    outlineColor: '$border.control.focus',
    outlineOffset: '2px'
  },
  variants: {
    variant: {
      default: {
        color: '$text.support.default',
        backgroundColor: '$bg.support.overlay.default',
        '&:hover': {
          backgroundColor: '$bg.support.overlay.emphasis'
        }
      },
      success: {
        color: '$icon.on-color',
        backgroundColor: '$bg.inverse.overlay.subtle',
        '&:hover': {
          backgroundColor: '$bg.inverse.overlay.default'
        }
      },
      error: {
        color: '$icon.on-color',
        backgroundColor: '$bg.inverse.overlay.subtle',
        '&:hover': {
          backgroundColor: '$bg.inverse.overlay.default'
        }
      },
      warning: {
        color: '$icon.attention.default',
        backgroundColor: '$bg.support.overlay.default',
        '&:hover': {
          backgroundColor: '$bg.support.overlay.emphasis'
        }
      },
      loading: {
        color: '$text.support.default',
        backgroundColor: '$bg.support.overlay.default',
        '&:hover': {
          backgroundColor: '$bg.support.overlay.emphasis'
        }
      }
    }
  },
  defaultVariants: {
    variant: 'default'
  }
});

export const ToastProvider = Provider;
export const ToastViewport = StyledViewport;
export const Toast = ToastWrapper;
export const ToastContent = Content;
export const ToastTitle = StyledTitle;
export const ToastDescription = StyledDescription;
export const ToastAction = Action;
export const ToastClose = StyledClose;
