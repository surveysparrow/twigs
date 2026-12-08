import React, { ReactElement, ComponentProps } from 'react';
import clsx from 'clsx';
import { ScaleValue } from '@sparrowengg/twigs-stitches';
import { config, keyframes, styled } from '../stitches.config';
import { ButtonSideElement } from './side-element';
import {
  BUTTON_CLASSNAMES,
  getLoaderIconSizeFromButtonProps,
  getLoaderVariantFromButtonVariant
} from './utils';

const loadingBlink = keyframes({
  '50%': {
    opacity: 0.6
  },
  '0%, 100%': {
    opacity: 1
  }
});

const StyledButton = styled('button', {
  appearance: 'none',
  border: 'none',
  background: 'transparent',
  fontSize: '$lg',
  lineHeight: '$md',
  borderRadius: '$lg',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: '$7',
  cursor: 'pointer',
  transition: 'all $transitions$2, outline 0s, outline-offset 0s',
  '&:disabled': {
    opacity: 0.4,
    cursor: 'not-allowed'
  },
  '&:focus, &:active': {
    outline: 'none'
  },
  '&:focus-visible': {
    outlineWidth: '2px',
    outlineStyle: 'solid',
    outlineColor: '$border.control.focus',
    outlineOffset: '2px'
  },
  [`&.${BUTTON_CLASSNAMES.loading} .${BUTTON_CLASSNAMES.content}`]: {
    animation: `${loadingBlink} 1.5s cubic-bezier(0.51, 0, 0, 1) infinite`
  },
  variants: {
    size: {
      '2xl': {
        padding: '$9 $14',
        borderRadius: '$2xl',
        fontSize: '$lg',
        lineHeight: '$lg',
        height: '$16',
        [`& .${BUTTON_CLASSNAMES.iconBox}`]: {
          width: '$6',
          height: '$6'
        }
      },
      xl: {
        padding: '$5 $10',
        borderRadius: '$xl',
        fontSize: '$lg',
        lineHeight: '$lg',
        height: '$12',
        [`& .${BUTTON_CLASSNAMES.iconBox}`]: {
          width: '$6',
          height: '$6'
        }
      },
      lg: {
        padding: '$4 $8',
        borderRadius: '$lg',
        fontSize: '$md',
        lineHeight: '$md',
        height: '$10',
        [`& .${BUTTON_CLASSNAMES.iconBox}`]: {
          width: '$5',
          height: '$5'
        }
      },
      md: {
        padding: '$3 $6',
        borderRadius: '$lg',
        fontSize: '$sm',
        lineHeight: '$md',
        height: '$8',
        [`& .${BUTTON_CLASSNAMES.iconBox}`]: {
          width: '$5',
          height: '$5'
        }
      },
      sm: {
        padding: '$1 $4',
        borderRadius: '$sm',
        fontSize: '$sm',
        fontWeight: '$5',
        lineHeight: '$sm',
        height: '$6',
        [`& .${BUTTON_CLASSNAMES.iconBox}`]: {
          width: '$4',
          height: '$4'
        }
      },
      xs: {
        padding: '$1 $3',
        borderRadius: '$sm',
        fontSize: '$xs',
        fontWeight: '$5',
        lineHeight: '$xs',
        height: '$5',
        [`& .${BUTTON_CLASSNAMES.iconBox}`]: {
          width: '14px',
          height: '14px'
        }
      },
      xxs: {
        padding: '$1 $2',
        borderRadius: '$sm',
        fontSize: '$xxs',
        lineHeight: '$xxs',
        height: '$4',
        [`& .${BUTTON_CLASSNAMES.iconBox}`]: {
          width: '14px',
          height: '14px'
        }
      }
    },
    color: {
      default: {
        background: '$bg.support.overlay.default',
        color: '$text.support.default',
        [`&:hover:not(:disabled), &:focus, &.${BUTTON_CLASSNAMES.loading}`]: {
          color: '$text.support.emphasis',
          background: '$bg.support.overlay.emphasis'
        },
        '&:active:not(:disabled)': {
          color: '$text.support.strong',
          background: '$bg.support.overlay.strong'
        }
      },
      primary: {
        background: '$bg.brand.surface.default',
        color: '$text.on-color',
        '&:hover:not(:disabled), &:focus': {
          background: '$bg.brand.surface.emphasis'
        },
        [`&:active:not(:disabled), &.${BUTTON_CLASSNAMES.loading}`]: {
          background: '$bg.brand.surface.strong'
        }
      },
      secondary: {
        background: '$bg.support.surface.default',
        color: '$text.on-color',
        '&:hover:not(:disabled), &:focus': {
          background: '$bg.support.surface.emphasis'
        },
        [`&:active:not(:disabled), &.${BUTTON_CLASSNAMES.loading}`]: {
          background: '$bg.support.surface.strong'
        }
      },
      bright: {
        background: '$bg.neutral.surface.default',
        color: '$text.support.default',
        '&:hover:not(:disabled), &:focus': {
          color: '$text.support.emphasis',
          background: '$bg.state.hover'
        },
        [`&:active:not(:disabled), &.${BUTTON_CLASSNAMES.loading}`]: {
          color: '$text.support.strong',
          background: '$bg.state.pressed'
        }
      },
      light: {
        background: '$bg.inverse.overlay.subtle',
        color: '$text.on-color',
        '&:hover:not(:disabled), &:focus': {
          background: '$bg.inverse.overlay.default'
        },
        [`&:active:not(:disabled), &.${BUTTON_CLASSNAMES.loading}`]: {
          background: '$bg.inverse.overlay.emphasis'
        }
      },
      error: {
        background: '$bg.negative.subtle',
        color: '$text.negative.default',
        '&:hover:not(:disabled), &:focus': {
          background: '$bg.negative.default'
        },
        [`&:active:not(:disabled), &.${BUTTON_CLASSNAMES.loading}`]: {
          color: '$text.negative.strong',
          background: '$bg.negative.default'
        }
      }
    },
    variant: {
      solid: {
        unset: 'none'
      },
      ghost: {
        background: 'transparent'
      },
      outline: {
        background: '$bg.neutral.surface.default'
      }
    },
    loading: {
      true: {
        pointerEvents: 'none'
      }
    },
    isIcon: {
      true: {
        justifyContent: 'center',
        width: '$10',
        height: '$10'
      }
    },
    isLeftIcon: {
      true: {}
    },
    isRightIcon: {
      true: {}
    }
  },
  compoundVariants: [
    {
      isIcon: true,
      css: {
        padding: 0
      }
    },
    {
      variant: 'outline',
      size: 'xxs',
      css: {
        borderWidth: '$xs'
      }
    },
    {
      variant: 'outline',
      size: 'xs',
      css: {
        borderWidth: '$xs'
      }
    },
    {
      variant: 'outline',
      size: 'sm',
      css: {
        borderWidth: '$xs'
      }
    },
    {
      variant: 'outline',
      size: 'md',
      css: {
        borderWidth: '1.5px'
      }
    },
    {
      variant: 'outline',
      size: 'lg',
      css: {
        borderWidth: '$sm'
      }
    },
    {
      variant: 'outline',
      size: 'xl',
      css: {
        borderWidth: '$sm'
      }
    },
    {
      variant: 'outline',
      size: '2xl',
      css: {
        borderWidth: '$sm'
      }
    },
    {
      color: 'primary',
      variant: 'ghost',
      css: {
        background: 'transparent',
        color: '$text.brand.default',
        '&:hover:not(:disabled), &:focus': {
          color: '$text.brand.emphasis',
          background: '$bg.brand.overlay.subtle'
        },
        [`&:active:not(:disabled), &.${BUTTON_CLASSNAMES.loading}`]: {
          color: '$text.brand.strong',
          background: '$bg.brand.overlay.default'
        }
      }
    },
    {
      color: 'primary',
      variant: 'outline',
      css: {
        color: '$text.brand.default',
        background: '$bg.neutral.surface.default',
        borderColor: '$border.brand.subtle',
        borderStyle: 'solid',
        '&:hover:not(:disabled), &:focus': {
          borderColor: '$border.brand.default',
          color: '$text.brand.emphasis',
          background: '$bg.neutral.surface.default'
        },
        [`&:active:not(:disabled), &.${BUTTON_CLASSNAMES.loading}`]: {
          borderColor: '$border.brand.emphasis',
          color: '$text.brand.strong',
          background: '$bg.neutral.surface.default'
        }
      }
    },
    {
      color: 'secondary',
      variant: 'ghost',
      css: {
        background: 'transparent',
        color: '$text.support.default',
        '&:hover:not(:disabled), &:focus': {
          color: '$text.support.emphasis',
          background: '$bg.support.overlay.subtle'
        },
        [`&:active:not(:disabled), &.${BUTTON_CLASSNAMES.loading}`]: {
          color: '$text.support.strong',
          background: '$bg.support.overlay.default'
        }
      }
    },
    {
      color: 'secondary',
      variant: 'outline',
      css: {
        color: '$text.support.default',
        background: '$bg.neutral.surface.default',
        borderColor: '$border.support.subtle',
        borderStyle: 'solid',
        '&:hover:not(:disabled), &:focus': {
          borderColor: '$border.support.default',
          color: '$text.support.emphasis',
          background: '$bg.neutral.surface.default'
        },
        [`&:active:not(:disabled), &.${BUTTON_CLASSNAMES.loading}`]: {
          borderColor: '$border.support.strong',
          color: '$text.support.strong',
          background: '$bg.neutral.surface.default'
        }
      }
    },
    {
      color: 'light',
      variant: 'outline',
      css: {
        color: '$text.on-color',
        background: 'transparent',
        borderColor: '$border.inverse.subtle',
        borderStyle: 'solid',
        '&:hover:not(:disabled), &:focus': {
          borderColor: '$border.inverse.default',
          color: '$text.on-color',
          background: 'transparent'
        },
        [`&:active:not(:disabled), &.${BUTTON_CLASSNAMES.loading}`]: {
          borderColor: '$border.inverse.strong',
          color: '$text.on-color',
          background: 'transparent'
        }
      }
    },
    {
      color: 'default',
      variant: 'ghost',
      css: {
        background: 'transparent',
        color: '$text.default',
        '&:hover:not(:disabled), &:focus': {
          color: '$text.strong',
          background: '$bg.state.hover'
        },
        [`&:active:not(:disabled), &.${BUTTON_CLASSNAMES.loading}`]: {
          color: '$text.strong',
          background: '$bg.state.pressed'
        }
      }
    },
    {
      color: 'light',
      variant: 'ghost',
      css: {
        background: 'transparent',
        color: '$text.on-color',
        '&:hover:not(:disabled), &:focus': {
          color: '$text.on-color',
          background: '$bg.inverse.overlay.subtle'
        },
        [`&:active:not(:disabled), &.${BUTTON_CLASSNAMES.loading}`]: {
          color: '$text.on-color',
          background: '$bg.inverse.overlay.default'
        }
      }
    },
    {
      color: 'error',
      variant: 'ghost',
      css: {
        background: 'transparent',
        color: '$text.negative.default',
        '&:hover:not(:disabled), &:focus': {
          color: '$text.negative.default',
          background: '$bg.negative.subtle'
        },
        [`&:active:not(:disabled), &.${BUTTON_CLASSNAMES.loading}`]: {
          color: '$text.negative.strong',
          background: '$bg.negative.default'
        }
      }
    },
    {
      color: 'error',
      variant: 'outline',
      css: {
        color: '$text.negative.default',
        background: '$bg.neutral.surface.default',
        borderColor: '$border.negative.subtle',
        borderStyle: 'solid',
        '&:hover:not(:disabled), &:focus': {
          borderColor: '$border.negative.default',
          color: '$text.negative.default',
          background: '$bg.neutral.surface.default'
        },
        [`&:active:not(:disabled), &.${BUTTON_CLASSNAMES.loading}`]: {
          borderColor: '$border.negative.strong',
          color: '$text.negative.strong',
          background: '$bg.neutral.surface.default'
        }
      }
    },
    {
      isIcon: true,
      size: '2xl',
      css: {
        width: '$16',
        height: '$16',
        [`& .${BUTTON_CLASSNAMES.iconBox}`]: {
          width: '$8',
          height: '$8'
        }
      }
    },
    {
      isIcon: true,
      size: 'xl',
      css: {
        width: '$12',
        height: '$12',
        [`& .${BUTTON_CLASSNAMES.iconBox}`]: {
          width: '$8',
          height: '$8'
        }
      }
    },
    {
      isIcon: true,
      size: 'lg',
      css: {
        width: '$10',
        height: '$10',
        [`& .${BUTTON_CLASSNAMES.iconBox}`]: {
          width: '$6',
          height: '$6'
        }
      }
    },
    {
      isIcon: true,
      size: 'md',
      css: {
        width: '$8',
        height: '$8',
        [`& .${BUTTON_CLASSNAMES.iconBox}`]: {
          width: '$5',
          height: '$5'
        }
      }
    },
    {
      isIcon: true,
      size: 'sm',
      css: {
        width: '$6',
        height: '$6',
        [`& .${BUTTON_CLASSNAMES.iconBox}`]: {
          width: '$5',
          height: '$5'
        }
      }
    },
    {
      isIcon: true,
      size: 'xs',
      css: {
        width: '$5',
        height: '$5',
        [`& .${BUTTON_CLASSNAMES.iconBox}`]: {
          width: '$4',
          height: '$4'
        }
      }
    },
    {
      isIcon: true,
      size: 'xxs',
      css: {
        width: '$4',
        height: '$4',
        [`& .${BUTTON_CLASSNAMES.iconBox}`]: {
          width: '14px',
          height: '14px'
        }
      }
    },
    {
      isLeftIcon: true,
      size: '2xl',
      css: {
        paddingLeft: '$10'
      }
    },
    {
      isLeftIcon: true,
      size: 'xl',
      css: {
        paddingLeft: '$8'
      }
    },
    {
      isLeftIcon: true,
      size: 'lg',
      css: {
        paddingLeft: '$6'
      }
    },
    {
      isLeftIcon: true,
      size: 'md',
      css: {
        paddingLeft: '$4'
      }
    },
    {
      isLeftIcon: true,
      size: 'sm',
      css: {
        paddingLeft: '$3'
      }
    },
    {
      isLeftIcon: true,
      size: 'xs',
      css: {
        paddingLeft: '$2'
      }
    },
    {
      isLeftIcon: true,
      size: 'xxs',
      css: {
        paddingLeft: '$1'
      }
    },
    {
      isRightIcon: true,
      size: '2xl',
      css: {
        paddingRight: '$10'
      }
    },
    {
      isRightIcon: true,
      size: 'xl',
      css: {
        paddingRight: '$8'
      }
    },
    {
      isRightIcon: true,
      size: 'lg',
      css: {
        paddingRight: '$6'
      }
    },
    {
      isRightIcon: true,
      size: 'md',
      css: {
        paddingRight: '$4'
      }
    },
    {
      isRightIcon: true,
      size: 'sm',
      css: {
        paddingRight: '$3'
      }
    },
    {
      isRightIcon: true,
      size: 'xs',
      css: {
        paddingRight: '$2'
      }
    },
    {
      isRightIcon: true,
      size: 'xxs',
      css: {
        paddingRight: '$1'
      }
    }
  ],
  defaultVariants: {
    color: 'default',
    size: 'sm',
    variant: 'solid'
  }
});

export interface ButtonBaseProps {
  leftIcon?: ReactElement;
  rightIcon?: ReactElement;
  icon?: ReactElement;
  loading?: boolean;
  disabled?: boolean;
  loader?: ReactElement | 'line' | 'circle';
}

export type ButtonProps = ButtonBaseProps &
  ComponentProps<typeof StyledButton> &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: React.ElementType;
  };

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      color = 'primary',
      icon,
      leftIcon,
      rightIcon,
      loading,
      disabled,
      loader,
      onClick,
      ...rest
    },
    ref
  ) => {
    const hasNoIcon = !(leftIcon || rightIcon || icon);
    let buttonLoaderMargin: ScaleValue<'space', typeof config> = '$2';

    if (rest.size === '2xl') {
      buttonLoaderMargin = '$4';
    } else if (
      ['xxs', 'xs', 'sm'].includes(
        rest.size as Extract<ButtonProps['size'], string>
      )
    ) {
      buttonLoaderMargin = '$1';
    }

    const { size: loaderSize, ...loaderCSS } = getLoaderIconSizeFromButtonProps(
      {
        buttonSize: rest.size,
        loaderType: loader
      }
    );
    const loaderColor = getLoaderVariantFromButtonVariant({
      variant: rest.variant ?? 'solid',
      color
    });

    return (
      <StyledButton
        type="button"
        ref={ref}
        color={color}
        isIcon={!!icon}
        isLeftIcon={!!leftIcon}
        isRightIcon={!!rightIcon}
        disabled={disabled}
        data-testid="button"
        onClick={onClick}
        className={clsx(className, BUTTON_CLASSNAMES.button, {
          [`${BUTTON_CLASSNAMES.loading}`]: !!loading,
          [`${BUTTON_CLASSNAMES.disabled}`]: disabled
        })}
        {...rest}
      >
        {icon && (
          <ButtonSideElement
            icon={icon}
            loaderSize={loaderSize}
            loaderCSS={loaderCSS}
            loading={!!loading}
            loader={loader}
            loaderColor={loaderColor}
          />
        )}

        {(leftIcon || hasNoIcon) && (
          <ButtonSideElement
            icon={hasNoIcon ? undefined : leftIcon}
            loaderSize={loaderSize}
            loaderCSS={loaderCSS}
            loading={!!loading}
            loader={loader}
            loaderColor={loaderColor}
            containerStyle={{
              marginRight: hasNoIcon && !loading ? '0' : buttonLoaderMargin
            }}
          />
        )}

        <span className={BUTTON_CLASSNAMES.content}>{children}</span>

        {rightIcon && (
          <ButtonSideElement
            icon={rightIcon}
            loaderSize={loaderSize}
            loaderCSS={loaderCSS}
            loading={!!loading}
            loaderColor={loaderColor}
            containerStyle={{
              marginLeft: buttonLoaderMargin
            }}
            loader={loader}
          />
        )}
      </StyledButton>
    );
  }
);
