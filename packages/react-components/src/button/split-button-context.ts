import { createContext } from 'react';

type SplitButtonContextType = {
  size?: 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  color?: 'primary' | 'secondary' | 'default' | 'light' | 'error';
  disabled?: boolean;
};

const defaultProps: SplitButtonContextType = {
  size: 'md',
  color: 'primary',
  disabled: false
};

export const SplitButtonContext = createContext<SplitButtonContextType>(defaultProps);
