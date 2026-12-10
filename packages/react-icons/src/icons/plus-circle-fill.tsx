import React from 'react';
import { IconProps } from '../types';

export const PlusCircleFillIcon = React.forwardRef<SVGSVGElement, IconProps>(
  ({ color = 'currentColor', size = 32, ...rest }, ref) => {
    return (
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...rest}
        width={size}
        height={size}
        ref={ref}
      >
        <g clipPath="url(#clip0_3769_288)">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 29C8.81967 29 3 23.1803 3 16C3 8.81967 8.81967 3 16 3C23.1803 3 29 8.81967 29 16C29 23.1803 23.1803 29 16 29ZM15.25 10.3438A0.75 0.75 0 0 1 16.75 10.3438V15.2506H21.6568A0.75 0.75 0 0 1 21.6568 16.7506H16.75V21.6575A0.75 0.75 0 0 1 15.25 21.6575V16.7506H10.3431A0.75 0.75 0 0 1 10.3431 15.2506H15.25Z"
            fill={color}
          />
        </g>
        <defs>
          <clipPath id="clip0_3769_288">
            <rect width="32" height="32" fill="white" />
          </clipPath>
        </defs>
      </svg>
    );
  }
);
