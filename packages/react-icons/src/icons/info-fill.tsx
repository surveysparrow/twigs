import React from 'react';
import { IconProps } from '../types';

export const InfoFillIcon = React.forwardRef<SVGSVGElement, IconProps>(
  ({ color = 'currentColor', size = 32, ...rest }, ref) => {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...rest}
        width={size}
        height={size}
        ref={ref}
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21ZM10.5 15.575H11.484V11.925H10.875A0.675 0.675 0 0 1 10.875 10.575H12.159A0.675 0.675 0 0 1 12.834 11.25V15.575H13.5A0.675 0.675 0 0 1 13.5 16.925H10.5A0.675 0.675 0 0 1 10.5 15.575ZM10.875 8.4375A0.9375 0.9375 0 1 0 12.75 8.4375A0.9375 0.9375 0 1 0 10.875 8.4375Z"
          fill={color}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    );
  }
);
