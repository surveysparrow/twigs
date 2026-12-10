import clsx from 'clsx';
import React, {
  ComponentProps,
  ReactElement,
  ReactNode,
  useEffect,
  useMemo
} from 'react';
import ReactSelect, {
  ActionMeta,
  GroupBase,
  components as ReactSelectComponents,
  SelectInstance
} from 'react-select';
import AsyncSelect from 'react-select/async';
import AsyncCreatableSelect from 'react-select/async-creatable';
import CreatableSelect from 'react-select/creatable';
import { Box } from '../box';
import { Flex } from '../flex';
import { FormHelperText } from '../form-helper-text';
import { FormLabel } from '../form-label';
import { globalCss, styled } from '../stitches.config';

const selectStyles = {
  transition: 'all $transitions$2',
  '&--is-disabled': {
    cursor: 'not-allowed'
  },
  '& .twigs-select__control': {
    backgroundColor: '$bg.support.overlay.subtle',
    borderColor: 'transparent',
    transition: 'all 100ms, outline 0s, outline-offset 0s',
    '&:hover': {
      borderColor: '$border.neutral.default',
      background: '$bg.neutral.surface.default'
    },
    '&.twigs-select__control--is-focused': {
      background: '$bg.neutral.surface.default',
      borderColor: '$border.neutral.emphasis',
      boxShadow: 'none',
      // react-select removes the outline of the control with !important
      outlineWidth: '2px !important',
      outlineStyle: 'solid !important',
      outlineColor: '$border.control.focus !important',
      outlineOffset: '2px'
    },
    '&.twigs-select__control--is-disabled': {
      backgroundColor: '$bg.support.overlay.subtle',
      borderColor: '$border.neutral.default',
      opacity: 0.6
    },
    '&--menu-is-open': {
      '.twigs-select__value-container--has-value': {
        '.twigs-select__single-value': {
          color: '$text.subtle'
        }
      }
    }
  },
  '& .twigs-select__value-container, & .twigs-select__placeholder, &.twigs-select__single-value, &.twigs-select__input':
  {
    fontWeight: '$4'
  },
  '& .twigs-select__placeholder': {
    color: '$text.subtle'
  },
  '& .twigs-select__indicators': {
    height: '100%'
  },
  '& .twigs-select__value-container': {
    height: '100%',
    color: '$text.strong',
    paddingLeft: '$0',
    paddingRight: '$0'
  },
  '&.twigs-select--dropdown-indicator-left': {
    '& .twigs-select__control': {
      paddingRight: '$14'
    }
  },
  '&.twigs-select--dropdown-indicator-left .twigs-select__value-container': {
    paddingLeft: '$1'
  },
  '&.twigs-select--dropdown-indicator-right .twigs-select__value-container': {
    paddingRight: '$1'
  },
  '& .twigs-select__indicator': {
    padding: '0',
    color: '$icon.subtle',

    '&.twigs-select__clear-indicator': {
      padding: '0 $4'
    },
    '& svg': {
      width: '$4',
      height: '$4'
    }
  },
  '& .twigs-select__input-container': {
    color: '$text.strong',
    boxShadow: 'none',
    lineHeight: '$sm'
  },
  '& .twigs-select__menu': {
    overflow: 'hidden',
    margin: '$3 0',
    background: '$bg.neutral.surface.default',
    boxShadow: '0px 1px 1px 0px $colors$shadow.subtle, 0px 2px 5px 0px $colors$shadow.subtle, 0px 8px 12px 0px $colors$shadow.subtle',
    border: '0.5px solid $colors$border.neutral.default'
  },
  '& .twigs-select__single-value': {
    color: '$text.strong',
    lineHeight: '$sm'
  },
  '& .twigs-select__multi-value': {
    marginTop: 0,
    backgroundColor: '$bg.support.overlay.default'
  },
  '& .twigs-select__multi-value__label': {
    fontSize: '100%',
    color: '$text.strong'
  },
  '& .twigs-select__multi-value__remove': {
    color: '$icon.subtle',
    '&:hover': {
      color: '$icon.default',
      backgroundColor: '$bg.support.overlay.emphasis'
    }
  },
  '& .twigs-select__group-heading, & .twigs-select__menu-notice': {
    color: '$text.subtle'
  },
  '& .twigs-select__indicator-separator': {
    backgroundColor: '$border.neutral.default'
  },
  '& .twigs-select__option': {
    fontSize: '$sm',
    lineHeight: '$sm',
    fontWeight: '$4',
    padding: '$4 $6',
    color: '$text.strong',
    '&.twigs-select__option--is-focused': {
      backgroundColor: '$bg.support.overlay.subtle'
    },
    '&.twigs-select__option--is-selected': {
      color: '$text.strong',
      backgroundColor: '$bg.brand.overlay.default',
      '&.twigs-select__option--is-disabled': {
        opacity: 0.5,
        cursor: 'not-allowed',
        color: '$text.strong',
        backgroundColor: '$bg.brand.overlay.default'
      }
    },
    '&.twigs-select__option--is-disabled': {
      opacity: 0.5,
      cursor: 'not-allowed',
      color: '$text.default',
      background: 'none'
    }
  },
  '& .twigs-select--hide-indicator': {
    '& .twigs-select__indicator': {
      display: 'none'
    }
  },
  '& .twigs-select__clear-indicator': {
    '&:hover': {
      color: '$icon.default'
    }
  },
  variants: {
    size: {
      xl: {
        '& .twigs-select__control': {
          height: '$12',
          minHeight: '$12',
          borderRadius: '$xl',
          fontSize: '$md',
          padding: '0 $6'
        },
        '& .twigs-select__indicator': {
          '& svg': {
            width: '$5',
            height: '$5'
          }
        },
        '& .twigs-select__multi-value__label': {
          padding: '$4'
        }
      },
      lg: {
        '& .twigs-select__control': {
          height: '$10',
          minHeight: '$10',
          borderRadius: '$lg',
          fontSize: '$sm',
          padding: '0 $6'
        },
        '& .twigs-select__indicator': {
          '& svg': {
            width: '$5',
            height: '$5'
          }
        },
        '& .twigs-select__multi-value__label': {
          padding: '$3'
        },
        '& .twigs-select__value-container, & .twigs-select__placeholder, &.twigs-select__single-value, &.twigs-select__input':
        {
          fontSize: '$md'
        }
      },
      md: {
        '& .twigs-select__control': {
          height: '$8',
          minHeight: '$8',
          borderRadius: '$lg',
          fontSize: '$sm',
          padding: '0 $4'
        },
        '& .twigs-select__multi-value__label': {
          padding: '$2'
        }
      },
      sm: {
        '& .twigs-select__control': {
          height: '$6',
          minHeight: '$6',
          borderRadius: '$sm',
          fontSize: '$xs',
          padding: '0 $4'
        },
        '&.twigs-select--dropdown-indicator-right .twigs-select__value-container':
          {
            paddingRight: '$1'
          },
        '& .twigs-select__value-container, & .twigs-select__input-container': {
          paddingTop: 0,
          paddingBottom: 0
        },
        '& .twigs-select__multi-value__label': {
          padding: '$1'
        },
        '& .twigs-select__indicator': {
          '& svg': {
            width: '14px',
            height: '14px'
          }
        }
      }
    },
    variant: {
      default: {
        '& .twigs-select__control': {
          background: '$bg.neutral.surface.default',
          borderWidth: '$xs',
          borderStyle: 'solid',
          borderColor: '$border.neutral.default',
          '&:hover, &:focus, &:active': {
            borderWidth: '$xs',
            borderStyle: 'solid',
            borderColor: '$border.neutral.emphasis'
          }
        }
      },
      filled: {
        borderColor: 'transparent',

        '& .twigs-select__control': {
          '&--is-disabled': {
            border: '1px solid $border.neutral.default'
          },
          '&:hover, &:focus, &:active': {
            borderWidth: '$xs',
            borderStyle: 'solid',
            borderColor: '$border.neutral.emphasis'
          }
        }
      }
    }
  },
  defaultVariants: {
    size: 'sm',
    variant: 'default'
  }
};

const portalStyles = globalCss({
  '.twigs-select__menu-portal': selectStyles
});

export const StyledSelect = styled(ReactSelect, selectStyles);
export const StyledAsyncSelect = styled(AsyncSelect, selectStyles);
export const StyledCreatableSelect = styled(CreatableSelect, selectStyles);
export const StyledCreatableAsyncSelect = styled(
  AsyncCreatableSelect,
  selectStyles
);

type SelectBaseProps = {
  showSeparator?: boolean;
  isAsync?: boolean;
  isCreatable?: boolean;
  dropdownIndicatorIcon?: ReactElement;
  dropdownIndicatorPosition?: 'left' | 'right';
  label?: string;
  requiredIndicator?: boolean;
  info?: string | ReactNode;
  labelRightAddon?: ReactNode;
  error?: string;
  helperText?: string;
};

const DropdownIndicator = (props, dropdownIndicatorIcon) => {
  return (
    <ReactSelectComponents.DropdownIndicator {...props}>
      {React.cloneElement(dropdownIndicatorIcon)}
    </ReactSelectComponents.DropdownIndicator>
  );
};

// styled() drops react-select's option type, so onChange would only take `unknown`
type SelectOnChange = {
  // eslint-disable-next-line no-unused-vars, @typescript-eslint/no-explicit-any
  onChange?: (newValue: any, actionMeta: ActionMeta<any>) => void;
};

export type SelectProps = SelectBaseProps &
  SelectOnChange &
  Omit<ComponentProps<typeof StyledSelect>, 'onChange'> &
  Omit<ComponentProps<typeof StyledAsyncSelect>, 'onChange'> &
  Omit<ComponentProps<typeof StyledCreatableSelect>, 'onChange'> &
  Omit<ComponentProps<typeof StyledCreatableAsyncSelect>, 'onChange'>;

export const Select = React.forwardRef<
  SelectInstance<unknown, boolean, GroupBase<unknown>>,
  SelectProps
>(
  (
    {
      showSeparator,
      isAsync,
      isCreatable,
      components,
      dropdownIndicatorIcon,
      styles,
      dropdownIndicatorPosition = 'right',
      label,
      info,
      error,
      helperText,
      requiredIndicator,
      labelRightAddon,
      ...props
    },
    ref
  ) => {
    useEffect(() => {
      if (props.menuPortalTarget) {
        portalStyles();
      }
    }, [props.menuPortalTarget]);

    const customStyles = useMemo(() => {
      const isIconLeftPositioned = dropdownIndicatorPosition === 'left';
      return {
        ...styles,
        control: (base: any) => ({
          ...base,
          ...(isIconLeftPositioned && {
            flexDirection: 'row-reverse'
          })
        }),
        indicatorsContainer: (base: any) => ({
          ...base,
          ...(isIconLeftPositioned && {
            flexDirection: 'row-reverse'
          })
        }),
        clearIndicator: (base: any) => ({
          ...base,
          ...(isIconLeftPositioned && {
            position: 'absolute',
            right: 0
          })
        })
      };
    }, [dropdownIndicatorPosition, styles]);

    // eslint-disable-next-line no-nested-ternary
    const SelectComponent = isCreatable
      ? isAsync
        ? StyledCreatableAsyncSelect
        : StyledCreatableSelect
      : isAsync
        ? StyledAsyncSelect
        : StyledSelect;
    const SelectElement = (
      <SelectComponent
        ref={ref}
        styles={customStyles}
        {...props}
        components={{
          ...(!showSeparator && {
            IndicatorSeparator: null
          }),
          ...(dropdownIndicatorIcon && {
            DropdownIndicator: (dropdownProps) => DropdownIndicator(dropdownProps, dropdownIndicatorIcon)
          }),
          ...components
        }}
        classNamePrefix="twigs-select"
        className={clsx(props.className, {
          'twigs-select--dropdown-indicator-left':
            dropdownIndicatorPosition === 'left',
          'twigs-select--dropdown-indicator-right':
            dropdownIndicatorPosition === 'right',
          'twigs-select--is-multi': props.isMulti
        })}
        theme={(theme) => ({ ...theme, borderRadius: 10 })}
      />
    );

    const labelSize = props.size === 'xl' ? 'sm' : 'xs';

    return (
      <>
        {label || error || helperText ? (
          <Box>
            {label && (
              <Flex justifyContent="space-between" css={{ marginBottom: '$2' }}>
                <FormLabel
                  requiredIndicator={requiredIndicator}
                  info={info}
                  size={labelSize}
                  rightAddon={labelRightAddon}
                >
                  {label}
                </FormLabel>
              </Flex>
            )}
            {SelectElement}
            {error || helperText ? (
              <Box
                css={{
                  marginTop: ['lg', 'xl'].includes(props.size as string)
                    ? '$2'
                    : '$1'
                }}
              >
                <FormHelperText
                  size={labelSize}
                  color={error ? 'error' : 'info'}
                >
                  {error || helperText}
                </FormHelperText>
              </Box>
            ) : null}
          </Box>
        ) : (
          SelectElement
        )}
      </>
    );
  }
);

export { ReactSelectComponents };
