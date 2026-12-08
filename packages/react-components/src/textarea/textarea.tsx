import {
  ComponentProps,
  FunctionComponent,
  ReactElement,
  ReactNode,
  forwardRef,
  useId,
  useMemo
} from 'react';
import { Box } from '../box';
import { Flex } from '../flex';
import { FormHelperText } from '../form-helper-text';
import { FormLabel } from '../form-label';
import { errorBorderStyles } from '../input';
import { styled } from '../stitches.config';
import { Text } from '../text';

const StyledTextarea = styled('textarea', {
  width: '100%',
  color: '$text.strong',
  borderWidth: '$xs',
  borderStyle: 'solid',
  borderColor: 'transparent',
  transition: 'all $transitions$2, outline 0s, outline-offset 0s',
  '&::placeholder': {
    color: '$text.subtle'
  },
  '&:hover:not(:disabled), &:focus, &:active:not(:disabled)': {
    background: '$bg.neutral.surface.default',
    borderWidth: '$xs',
    borderStyle: 'solid',
    borderColor: '$border.neutral.emphasis'
  },
  '&:focus, &:active:not(:disabled)': {
    outlineWidth: '2px',
    outlineStyle: 'solid',
    outlineColor: '$border.control.focus',
    outlineOffset: '2px',
    background: '$bg.neutral.surface.default'
  },
  '&:disabled': {
    color: '$text.strong',
    backgroundColor: '$bg.support.overlay.subtle',
    cursor: 'not-allowed',
    borderWidth: '$xs',
    borderStyle: 'solid',
    borderColor: '$border.neutral.default',
    opacity: 0.6,
    '&:hover': {
      boxShadow: 'none'
    }
  },
  borderRadius: '$md',
  padding: '$6',
  variants: {
    resize: {
      horizontal: {
        resize: 'horizontal'
      },
      vertical: {
        resize: 'vertical'
      },
      both: {
        resize: 'both'
      },
      none: {
        resize: 'none'
      }
    },
    size: {
      sm: {
        padding: '$2 $4',
        borderRadius: '$sm',
        fontSize: '$xs'
      },
      md: {
        padding: '$3 $4',
        borderRadius: '$lg',
        fontSize: '$sm'
      },
      lg: {
        padding: '$4 $6',
        borderRadius: '$lg',
        fontSize: '$sm'
      },
      xl: {
        padding: '$6',
        borderRadius: '$xl',
        fontSize: '$md'
      }
    },
    variant: {
      default: {
        background: '$bg.neutral.surface.default',
        borderWidth: '$xs',
        borderStyle: 'solid',
        borderColor: '$border.neutral.default',
        '&:hover:not(:disabled), &:focus, &:active:not(:disabled)': {
          borderWidth: '$xs',
          borderStyle: 'solid',
          borderColor: '$border.neutral.emphasis'
        }
      },
      filled: {
        backgroundColor: '$bg.support.overlay.subtle'
      }
    }
  },
  defaultVariants: {
    resize: 'both',
    variant: 'default'
  }
});

interface TextareaBaseProps {
  label?: string;
  showCount?: boolean;
  error?: string;
  requiredIndicator?: boolean | ReactElement;
  errorBorder?: boolean;
  info?: string | ReactNode;
  helperText?: string;
  renderCounter?: ({
    length,
    maxLength
  }: {
    length: number;
    maxLength?: number;
  }) => ReactNode;
}

export type TextareaProps = TextareaBaseProps &
  ComponentProps<typeof StyledTextarea>;

export const Textarea: FunctionComponent<TextareaProps> = forwardRef(
  (
    {
      resize = 'both',
      variant = 'default',
      errorBorder = false,
      label,
      showCount,
      error,
      maxLength,
      requiredIndicator,
      helperText,
      css,
      value,
      defaultValue,
      size,
      info,
      rows,
      id,
      renderCounter,
      ...rest
    }: TextareaProps,
    ref
  ) => {
    const inputId = id || `form-input-${useId()}`;
    const mergedValue = value || defaultValue;

    const labelSize = size === 'xl' ? 'sm' : 'xs';

    const counterElement = useMemo(() => {
      if (!showCount) return null;

      if (renderCounter) {
        return renderCounter({
          length: mergedValue?.toString().length || 0,
          maxLength
        });
      }

      return (
        <Text
          css={{
            color: '$text.muted',
            ...(!label ? { marginLeft: 'auto' } : {})
          }}
          data-testid="textarea-char-count"
          size={labelSize}
        >
          {mergedValue?.toString().length || 0}
          {maxLength ? `/${maxLength}` : null}
        </Text>
      );
    }, [
      showCount,
      label,
      mergedValue,
      maxLength,
      inputId,
      labelSize,
      renderCounter
    ]);

    return (
      <Box>
        <Flex
          alignItems="center"
          justifyContent="space-between"
          css={{ marginBottom: '$2' }}
        >
          {(label || counterElement) && (
            <FormLabel
              size={labelSize}
              htmlFor={id}
              requiredIndicator={requiredIndicator}
              info={info}
              rightAddon={counterElement}
            >
              {label}
            </FormLabel>
          )}
        </Flex>
        <StyledTextarea
          value={value}
          defaultValue={defaultValue}
          rows={rows}
          css={{
            ...(errorBorder && {
              ...errorBorderStyles
            }),
            ...css
          }}
          {...(maxLength && {
            maxLength
          })}
          resize={resize}
          size={size}
          ref={ref}
          variant={variant}
          {...rest}
        />
        {error || helperText ? (
          <Box
            css={{
              marginTop: ['lg', 'xl'].includes(size as string) ? '$2' : '$1'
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
    );
  }
);
