import React, {
  ComponentProps,
  ReactNode,
  useState
} from 'react';
import clsx from 'clsx';
import { prefixClassName } from '@src/utils';
import { Box, BoxProps } from '../box';
import { styled } from '../stitches.config';

const CloseIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      fill="none"
      viewBox="0 0 20 20"
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        // eslint-disable-next-line max-len
        d="M2.5 10a7.5 7.5 0 1015.001-.001A7.5 7.5 0 002.5 10zm4.448 3.052a.781.781 0 010-1.104L8.895 10 6.948 8.052a.781.781 0 011.104-1.104L10 8.895l1.948-1.947a.781.781 0 111.104 1.104L11.105 10l1.947 1.948a.781.781 0 11-1.104 1.104L10 11.105l-1.948 1.947a.781.781 0 01-1.104 0z"
        clipRule="evenodd"
      />
    </svg>
  );
};

const StyledCloseButton = styled('button', {
  border: 'none',
  background: 'transparent',
  color: 'inherit',
  cursor: 'pointer',
  borderRadius: '$round',
  outline: 'none',
  padding: 0,

  '&:focus-visible': {
    outline: 'none',
    boxShadow: 'inset 0 0 0 3px $colors$border.negative.default'
  },

  svg: {
    width: '100%',
    height: '100%',
    display: 'block'
  }
});

const SideElementContainer = styled('span', {
  display: 'inline-flex',

  svg: {
    width: '100%',
    height: '100%'
  }
});

const StyledChipContent = styled('span', {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '$2',
  height: '100%',
  position: 'relative',
  borderRadius: 'inherit',
  backgroundColor: 'inherit'
});

const CLASSNAMES = {
  addonElementStart: prefixClassName('addon-element--start'),
  addonElementEnd: prefixClassName('addon-element--end'),
  chip: prefixClassName('chip'),
  chipContent: prefixClassName('chip__content'),
  chipWithAddonStart: `${prefixClassName('chip')}--with-addon-start`,
  chipWithAddonEnd: `${prefixClassName('chip')}--with-addon-end`
};

const StyledChip = styled(Box, {
  display: 'inline-flex',
  flexShrink: '0',
  alignItems: 'center',
  outline: 'none',
  position: 'relative',
  '&:focus-visible': {
    outlineWidth: '2px',
    outlineStyle: 'solid',
    outlineColor: '$border.control.focus',
    outlineOffset: '2px'
  },
  '&:before': {
    content: '',
    position: 'absolute',
    width: '100%',
    height: '100%',
    left: 0,
    top: 0,
    borderRadius: 'inherit',
    backgroundColor: '$bg.neutral.surface.default'
  },
  [`& .${CLASSNAMES.addonElementEnd}`]: {
    color: '$icon.subtle'
  },
  variants: {
    size: {
      xl: {
        height: '$10',
        fontSize: '$md',
        fontWeight: '$5',
        lineHeight: '$md',

        [`& ${StyledChipContent}`]: {
          gap: '$2',
          padding: '0 $7'
        },
        [`&.${CLASSNAMES.chipWithAddonStart} ${StyledChipContent}`]: {
          paddingLeft: '$5'
        },
        [`&.${CLASSNAMES.chipWithAddonEnd} ${StyledChipContent},
          &.closable ${StyledChipContent}`]: {
          paddingRight: '$5'
        },
        [`& ${StyledCloseButton}`]: {
          height: '$5',
          width: '$5'
        },
        [`& ${SideElementContainer}`]: {
          width: '$5',
          height: '$5'
        }
      },
      lg: {
        height: '$8',
        fontSize: '$sm',
        fontWeight: '$5',
        lineHeight: '$sm',

        [`& ${StyledChipContent}`]: {
          gap: '$2',
          padding: '0 $5'
        },
        [`&.${CLASSNAMES.chipWithAddonStart} ${StyledChipContent}`]: {
          paddingLeft: '$3'
        },
        [`&.${CLASSNAMES.chipWithAddonEnd} ${StyledChipContent},
          &.closable ${StyledChipContent}`]: {
          paddingRight: '$3'
        },
        [`& ${StyledCloseButton}`]: {
          height: '$5',
          width: '$5'
        },
        [`& ${SideElementContainer}`]: {
          width: '$5',
          height: '$5'
        }
      },
      md: {
        height: '$6',
        fontSize: '$xs',
        fontWeight: '$5',
        lineHeight: '$xs',

        [`& ${StyledChipContent}`]: {
          gap: '$1',
          padding: '0 $4'
        },
        [`&.${CLASSNAMES.chipWithAddonStart} ${StyledChipContent}`]: {
          paddingLeft: '$2'
        },
        [`&.${CLASSNAMES.chipWithAddonEnd} ${StyledChipContent},
          &.closable ${StyledChipContent}`]: {
          paddingRight: '$2'
        },
        [`& ${StyledCloseButton}`]: {
          height: '$4',
          width: '$4'
        },
        [`& ${SideElementContainer}`]: {
          width: '$4',
          height: '$4'
        }
      },
      sm: {
        height: '$5',
        fontSize: '$xs',
        fontWeight: '$5',
        lineHeight: '$xs',

        [`& ${StyledChipContent}`]: {
          gap: '$1',
          padding: '0 $3'
        },
        [`&.${CLASSNAMES.chipWithAddonStart} ${StyledChipContent}`]: {
          paddingLeft: '$2'
        },
        [`&.${CLASSNAMES.chipWithAddonEnd} ${StyledChipContent},
          &.closable ${StyledChipContent}`]: {
          paddingRight: '$2'
        },
        [`& ${StyledCloseButton}`]: {
          height: '$4',
          width: '$4'
        },
        [`& ${SideElementContainer}`]: {
          width: '$4',
          height: '$4'
        }
      },
      xs: {
        height: '$4',
        fontSize: '$xs',
        fontWeight: '$5',
        lineHeight: '$xxs',
        letterSpacing: '0.444px',

        [`& ${StyledChipContent}`]: {
          gap: '$1',
          padding: '0 $3'
        },
        [`&.${CLASSNAMES.chipWithAddonStart} ${StyledChipContent}`]: {
          paddingLeft: '$2'
        },
        [`&.${CLASSNAMES.chipWithAddonEnd} ${StyledChipContent},
          &.closable ${StyledChipContent}`]: {
          paddingRight: '$2'
        },
        [`& ${StyledCloseButton}`]: {
          height: '14px',
          width: '14px'
        },
        [`& ${SideElementContainer}`]: {
          width: '14px',
          height: '14px'
        }
      },
      '2xs': {
        height: '$3',
        fontSize: '$xxs',
        fontWeight: '$7',
        lineHeight: '$xxs',
        letterSpacing: '0.185px',

        [`& ${StyledChipContent}`]: {
          gap: '$1',
          padding: '0 $2'
        },
        [`&.${CLASSNAMES.chipWithAddonStart} ${StyledChipContent}`]: {
          paddingLeft: '$1'
        },
        [`&.${CLASSNAMES.chipWithAddonEnd} ${StyledChipContent},
          &.closable ${StyledChipContent}`]: {
          paddingRight: '$1'
        },
        [`& ${StyledCloseButton}`]: {
          height: '$2',
          width: '$2'
        },
        [`& ${SideElementContainer}`]: {
          width: '$2',
          height: '$2'
        }
      }
    },
    color: {
      default: {
        color: '$text.strong',
        backgroundColor: '$bg.neutral.surface.muted',
        [`& ${StyledCloseButton}`]: {
          color: '$icon.subtle'
        },
        [`&.closable ${StyledCloseButton}:hover,
          &.closable ${StyledCloseButton}:focus-within`]: {
          color: '$icon.default'
        },
        [`& .${CLASSNAMES.addonElementStart}`]: {
          color: '$icon.default'
        }
      },
      primary: {
        color: '$text.brand.strong',
        backgroundColor: '$bg.brand.overlay.default',
        [`& ${StyledCloseButton}`]: {
          color: '$icon.brand.default'
        },
        [`&.closable ${StyledCloseButton}:hover,
          &.closable ${StyledCloseButton}:focus-within`]: {
          color: '$icon.brand.emphasis'
        },
        [`& .${CLASSNAMES.addonElementStart}`]: {
          color: '$icon.brand.default'
        }
      },
      secondary: {
        color: '$text.on-color',
        backgroundColor: '$bg.support.surface.default',
        [`& ${StyledCloseButton}`]: {
          color: '$icon.on-color'
        },
        [`&.closable ${StyledCloseButton}:hover,
          &.closable ${StyledCloseButton}:focus-within`]: {
          color: '$icon.on-color'
        },
        [`& .${CLASSNAMES.addonElementStart}`]: {
          color: '$icon.on-color'
        }
      },
      error: {
        color: '$text.negative.default',
        backgroundColor: '$bg.negative.subtle',
        [`& ${StyledCloseButton}`]: {
          color: '$icon.negative.default'
        },
        [`&.closable ${StyledCloseButton}:hover,
          &.closable ${StyledCloseButton}:focus-within`]: {
          color: '$icon.negative.strong'
        },
        [`& .${CLASSNAMES.addonElementStart}`]: {
          color: '$icon.negative.default'
        }
      },
      warning: {
        color: '$text.attention.default',
        backgroundColor: '$bg.attention.subtle',
        [`& ${StyledCloseButton}`]: {
          color: '$icon.attention.default'
        },
        [`&.closable ${StyledCloseButton}:hover,
          &.closable ${StyledCloseButton}:focus-within`]: {
          color: '$icon.attention.default'
        },
        [`& .${CLASSNAMES.addonElementStart}`]: {
          color: '$icon.attention.default'
        }
      },
      success: {
        color: '$text.positive.default',
        backgroundColor: '$bg.positive.default',
        [`& ${StyledCloseButton}`]: {
          color: '$icon.positive.default'
        },
        [`&.closable ${StyledCloseButton}:hover,
          &.closable ${StyledCloseButton}:focus-within`]: {
          color: '$icon.positive.default'
        },
        [`& .${CLASSNAMES.addonElementStart}`]: {
          color: '$icon.positive.default'
        }
      },
      accent: {
        color: '$text.accent.default',
        backgroundColor: '$bg.accent.default',
        [`& ${StyledCloseButton}`]: {
          color: '$icon.accent.default'
        },
        [`&.closable ${StyledCloseButton}:hover,
          &.closable ${StyledCloseButton}:focus-within`]: {
          color: '$icon.accent.default'
        },
        [`& .${CLASSNAMES.addonElementStart}`]: {
          color: '$icon.accent.default'
        }
      }
    },
    rounded: {
      sm: {
        borderRadius: '$sm'
      },
      full: {
        borderRadius: '$pill'
      }
    },
    variant: {
      outline: {
        backgroundColor: '$bg.neutral.surface.default',
        borderWidth: '1px',
        borderStyle: 'solid',
        color: '$text.support.strong'
      },
      solid: {
        unset: 'none'
      }
    },
    selectable: {
      true: {
        color: '$text.support.strong',
        cursor: 'pointer',

        [`& ${StyledChipContent}`]: {
          color: '$text.support.strong'
        }
      }
    }
  },
  compoundVariants: [
    {
      size: 'lg',
      rounded: 'sm',
      css: {
        borderRadius: '$lg'
      }
    },
    {
      size: 'md',
      rounded: 'sm',
      css: {
        borderRadius: '$lg'
      }
    },
    {
      size: '3xs',
      rounded: 'sm',
      css: {
        borderRadius: '$xs'
      }
    },
    /* Outline variants */
    {
      color: 'default',
      variant: 'outline',
      css: {
        borderColor: '$border.neutral.default',
        backgroundColor: '$bg.neutral.surface.default',
        color: '$text.strong',
        [`& ${StyledCloseButton}`]: {
          color: '$icon.subtle'
        },
        [`&.closable ${StyledCloseButton}:hover,
          &.closable ${StyledCloseButton}:focus-within`]: {
          color: '$icon.default'
        }
      }
    },
    {
      color: 'primary',
      variant: 'outline',
      css: {
        borderColor: '$border.brand.subtle',
        backgroundColor: '$bg.neutral.surface.default',
        color: '$text.support.strong',
        [`& ${StyledCloseButton}`]: {
          color: '$icon.brand.default'
        }
      }
    },
    {
      color: 'secondary',
      variant: 'outline',
      css: {
        borderColor: '$border.support.subtle',
        backgroundColor: '$bg.neutral.surface.default',
        color: '$text.support.strong',
        [`& ${StyledCloseButton}`]: {
          color: '$icon.support.default'
        }
      }
    },
    {
      color: 'success',
      variant: 'outline',
      css: {
        borderColor: '$border.positive.subtle',
        backgroundColor: '$bg.neutral.surface.default',
        color: '$text.support.strong',
        [`& ${StyledCloseButton}`]: {
          color: '$icon.positive.default'
        }
      }
    },
    {
      color: 'warning',
      variant: 'outline',
      css: {
        borderColor: '$border.attention.subtle',
        backgroundColor: '$bg.neutral.surface.default',
        color: '$text.support.strong',
        [`& ${StyledCloseButton}`]: {
          color: '$icon.attention.default'
        }
      }
    },
    {
      color: 'error',
      variant: 'outline',
      css: {
        borderColor: '$border.negative.subtle',
        backgroundColor: '$bg.neutral.surface.default',
        color: '$text.support.strong',
        [`& ${StyledCloseButton}`]: {
          color: '$icon.negative.default'
        }
      }
    },
    {
      color: 'accent',
      variant: 'outline',
      css: {
        borderColor: '$border.accent.subtle',
        backgroundColor: '$bg.neutral.surface.default',
        color: '$text.support.strong',
        [`& ${StyledCloseButton}`]: {
          color: '$icon.accent.default'
        }
      }
    },
    /* Solid selectable badge variants */
    {
      color: 'primary',
      variant: 'solid',
      selectable: true,
      css: {
        color: '$text.support.strong',
        backgroundColor: '$bg.brand.overlay.default',

        '&:hover': {
          backgroundColor: '$bg.brand.overlay.emphasis'
        },
        '&.active': {
          backgroundColor: '$bg.brand.overlay.emphasis'
        }
      }
    },
    {
      color: 'secondary',
      variant: 'solid',
      selectable: true,
      css: {
        color: '$text.support.strong',
        backgroundColor: '$bg.support.overlay.default',
        // the plain secondary chip is dark with white icons; on this light tint they need a visible colour
        [`& ${StyledCloseButton}, &.closable ${StyledCloseButton}:hover, &.closable ${StyledCloseButton}:focus-within,
          & .${CLASSNAMES.addonElementStart}`]: {
          color: '$icon.support.default'
        },

        '&:hover': {
          backgroundColor: '$bg.support.overlay.emphasis'
        },
        '&.active': {
          backgroundColor: '$bg.support.overlay.strong'
        }
      }
    },
    {
      color: 'default',
      variant: 'solid',
      selectable: true,
      css: {
        color: '$text.support.strong',
        backgroundColor: '$bg.neutral.overlay.subtle',

        '&:hover': {
          backgroundColor: '$bg.neutral.overlay.default'
        },
        '&.active': {
          backgroundColor: '$bg.neutral.overlay.default'
        }
      }
    },
    {
      color: 'accent',
      variant: 'solid',
      selectable: true,
      css: {
        color: '$text.support.strong',
        backgroundColor: '$bg.accent.subtle',

        '&:hover': {
          backgroundColor: '$bg.accent.default'
        },
        '&.active': {
          backgroundColor: '$bg.accent.default'
        }
      }
    },
    {
      color: 'success',
      variant: 'solid',
      selectable: true,
      css: {
        color: '$text.support.strong',
        backgroundColor: '$bg.positive.subtle',

        '&:hover': {
          backgroundColor: '$bg.positive.default'
        },
        '&.active': {
          backgroundColor: '$bg.positive.default'
        }
      }
    },
    {
      color: 'warning',
      variant: 'solid',
      selectable: true,
      css: {
        color: '$text.support.strong',
        backgroundColor: '$bg.attention.subtle',

        '&:hover': {
          backgroundColor: '$bg.attention.default'
        },
        '&.active': {
          backgroundColor: '$bg.attention.default'
        }
      }
    },
    {
      color: 'error',
      variant: 'solid',
      selectable: true,
      css: {
        color: '$text.support.strong',
        backgroundColor: '$bg.negative.subtle',

        '&:hover': {
          backgroundColor: '$bg.negative.default'
        },
        '&.active': {
          backgroundColor: '$bg.negative.default'
        }
      }
    },
    /* Outline selectable badge variants */
    {
      color: 'primary',
      variant: 'outline',
      selectable: true,
      css: {
        '&:hover': {
          backgroundColor: '$bg.brand.overlay.subtle'
        },
        '&.active': {
          borderColor: '$border.brand.emphasis',
          backgroundColor: '$bg.brand.overlay.default'
        }
      }
    },
    {
      color: 'secondary',
      variant: 'outline',
      selectable: true,
      css: {
        '&:hover': {
          borderColor: '$border.support.default',
          backgroundColor: '$bg.support.overlay.subtle'
        },
        '&.active': {
          borderColor: '$border.support.strong',
          backgroundColor: '$bg.support.overlay.default'
        }
      }
    },
    {
      color: 'default',
      variant: 'outline',
      selectable: true,
      css: {
        '&:hover': {
          backgroundColor: '$bg.neutral.overlay.subtle'
        },
        '&.active': {
          borderColor: '$border.neutral.emphasis',
          backgroundColor: '$bg.neutral.overlay.default'
        }
      }
    },
    {
      color: 'error',
      variant: 'outline',
      selectable: true,
      css: {
        '&:hover': {
          backgroundColor: '$bg.negative.subtle'
        },
        '&.active': {
          borderColor: '$border.negative.strong',
          backgroundColor: '$bg.negative.subtle'
        }
      }
    },
    {
      color: 'warning',
      variant: 'outline',
      selectable: true,
      css: {
        '&:hover': {
          backgroundColor: '$bg.attention.subtle'
        },
        '&.active': {
          borderColor: '$border.attention.strong',
          backgroundColor: '$bg.attention.subtle'
        }
      }
    },
    {
      color: 'success',
      variant: 'outline',
      selectable: true,
      css: {
        '&:hover': {
          backgroundColor: '$bg.positive.subtle'
        },
        '&.active': {
          borderColor: '$border.positive.strong',
          backgroundColor: '$bg.positive.subtle'
        }
      }
    },
    {
      color: 'accent',
      variant: 'outline',
      selectable: true,
      css: {
        '&:hover': {
          backgroundColor: '$bg.accent.subtle'
        },
        '&.active': {
          borderColor: '$border.accent.strong',
          backgroundColor: '$bg.accent.subtle'
        }
      }
    }
  ],
  defaultVariants: {
    size: 'sm',
    color: 'default',
    variant: 'solid',
    rounded: 'sm'
  }
});

export interface ChipBaseProps {
  closable?: boolean;
  children?: ReactNode;
  onClose?: () => void;
  leftElement?: ReactNode;
  rightElement?: ReactNode;
  active?: boolean;
  defaultActive?: boolean;
  onActiveStateChange?: (active: boolean) => void;
}

export type ChipProps = ChipBaseProps &
  ComponentProps<typeof StyledChip> &
  BoxProps;

export const Chip = React.forwardRef<typeof StyledChip, ChipProps>(
  (
    {
      color,
      onClose,
      closable,
      children,
      leftElement,
      rightElement,
      defaultActive,
      active,
      onActiveStateChange,
      ...props
    },
    ref
  ) => {
    const [isActive, setIsActive] = useState(defaultActive ?? false);

    const handleChange = () => {
      if (typeof active === 'boolean') {
        if (onActiveStateChange) {
          onActiveStateChange(!active);
        } else {
          // eslint-disable-next-line no-console
          console.warn(
            "You provided 'active' prop without 'onActiveStateChange'"
          );
        }
        return;
      }
      if (onActiveStateChange) {
        onActiveStateChange(!isActive);
      }
      setIsActive(!isActive);
    };

    return (
      <StyledChip
        ref={ref}
        data-testid="chip"
        tabIndex={0}
        color={color}
        onClick={handleChange}
        onKeyDown={(e) => {
          if (e.key === ' ') {
            e.preventDefault();
            handleChange();
          }
        }}
        {...props}
        className={clsx(
          CLASSNAMES.chip,
          {
            active: active ?? isActive,
            closable,
            [CLASSNAMES.chipWithAddonStart]: !!leftElement,
            [CLASSNAMES.chipWithAddonEnd]: !!rightElement
          },
          props.className
        )}
      >
        <StyledChipContent className={CLASSNAMES.chipContent}>
          {leftElement && (
            <SideElementContainer
              className={CLASSNAMES.addonElementStart}
              data-testid="left-element"
            >
              {leftElement}
            </SideElementContainer>
          )}
          {children}
          {closable && (
            <StyledCloseButton
              data-testid="close-button"
              type="button"
              {...(onClose && { onClick: onClose })}
            >
              <CloseIcon />
            </StyledCloseButton>
          )}
          {rightElement && (
            <SideElementContainer
              className={CLASSNAMES.addonElementEnd}
              data-testid="right-element"
            >
              {rightElement}
            </SideElementContainer>
          )}
        </StyledChipContent>
      </StyledChip>
    );
  }
);
