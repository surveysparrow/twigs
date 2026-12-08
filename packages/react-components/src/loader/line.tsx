import React, { FunctionComponent } from 'react';
import { CSS, VariantProps } from '@sparrowengg/twigs-stitches';
import { styled, keyframes, config } from '../stitches.config';
import { Box } from '../box';
import { prefixClassName } from '../utils';

const loaderMove = keyframes({
  '0%': {
    left: '-10px'
  },
  '100%': {
    left: 'calc(100% + 10px)'
  }
});

const StyledContainer = styled(Box, {
  width: '$6',
  backgroundColorOpacity: ['$icon.on-color', 0.5],
  borderRadius: '100px',
  position: 'relative',
  overflow: 'hidden',
  '& div': {
    width: '10px',
    height: '100%',
    backgroundColor: '$icon.on-color',
    borderRadius: '100px',
    position: 'absolute',
    animation: `${loaderMove} 1.5s infinite cubic-bezier(0.51, 0, 0, 1)`,
    animationDelay: '0.15s'
  },
  variants: {
    size: {
      sm: {
        height: '4px'
      },
      md: {
        height: '5px'
      },
      lg: {
        height: '6px'
      },
      xl: {
        height: '8px'
      }
    },
    color: {
      primary: {
        backgroundColorOpacity: ['$icon.brand.strong', 0.25],

        [`.${prefixClassName('line-loader__dot')}`]: {
          backgroundColor: '$icon.brand.strong'
        }
      },
      secondary: {
        backgroundColorOpacity: ['$icon.support.emphasis', 0.4],

        [`.${prefixClassName('line-loader__dot')}`]: {
          backgroundColor: '$icon.support.emphasis'
        }
      },
      bright: {
        backgroundColorOpacity: ['$icon.on-color', 0.5],

        [`.${prefixClassName('line-loader__dot')}`]: {
          backgroundColor: '$icon.on-color'
        }
      },
      negative: {
        backgroundColorOpacity: ['$icon.negative.default', 0.4],

        [`.${prefixClassName('line-loader__dot')}`]: {
          backgroundColor: '$icon.negative.default'
        }
      }
    }
  },
  defaultVariants: {
    size: 'sm',
    color: 'primary'
  }
});

export type LineLoaderProps = VariantProps<typeof StyledContainer> &
  React.HTMLAttributes<HTMLDivElement> & {
    css?: CSS<typeof config>;
    containerRef?: React.Ref<HTMLDivElement>;
  };

export const LineLoader: FunctionComponent<LineLoaderProps> = ({
  css,
  containerRef,
  ...props
}) => {
  return (
    <StyledContainer
      data-testid="line-loader"
      {...props}
      ref={containerRef}
      css={css}
    >
      <Box className={`${prefixClassName('line-loader__dot')}`} />
    </StyledContainer>
  );
};
