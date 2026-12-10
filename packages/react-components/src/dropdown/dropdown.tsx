import React, {
  ReactNode,
  ComponentProps,
  ReactElement,
  createContext,
  useContext
} from 'react';
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import { Flex } from '../flex';
import { styled, keyframes } from '../stitches.config';

const ChevronRightIcon = () => {
  return (
    <svg
      width="6"
      height="10"
      viewBox="0 0 6 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1.33325 8.33332L4.66658 4.99999L1.33325 1.66666"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

type DropdownContextType = {
  size: 'md' | 'sm';
};

const DropdownContext = createContext<DropdownContextType>({
  size: 'md' // Default Value
});

const DropdownProvider = ({
  children,
  size = 'md'
}: {
  children: ReactNode;
  size?: 'md' | 'sm';
}) => {
  return (
    <DropdownContext.Provider value={{ size }}>
      {children}
    </DropdownContext.Provider>
  );
};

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

const itemStyles = {
  all: 'unset',
  color: '$text.strong',
  display: 'flex',
  alignItems: 'center',
  position: 'relative',
  userSelect: 'none',
  '&[data-disabled]': {
    background: '$bg.neutral.surface.default',
    opacity: '0.4',
    color: '$text.default',
    pointerEvents: 'none'
  },

  '&[data-highlighted]': {
    backgroundColor: '$bg.support.overlay.subtle',
    color: '$text.strong'
  }
};

const StyledItem = styled(DropdownMenuPrimitive.Item, { ...itemStyles });

const mediumItemStyles = {
  fontSize: '$md',
  lineHeight: '$md',
  padding: '$4 $6'
};

const smallItemStyles = {
  fontSize: '$sm',
  lineHeight: '$sm',
  padding: '$3 $6'
};

const StyledArrow = styled(DropdownMenuPrimitive.Arrow, {
  fill: '$bg.neutral.surface.default'
});

const StyledCheckboxItem = styled(DropdownMenuPrimitive.CheckboxItem, {
  ...itemStyles
});
const StyledRadioItem = styled(DropdownMenuPrimitive.RadioItem, {
  ...itemStyles
});
const StyledSubTrigger = styled(DropdownMenuPrimitive.SubTrigger, {
  '&[data-state="open"]': {
    backgroundColor: '$bg.support.overlay.subtle',
    color: '$text.strong'
  },
  ...itemStyles
});

const StyledSubTriggerIcon = styled(Flex, {
  alignItems: 'center',
  marginLeft: 'auto',
  paddingInlineStart: '$10',
  color: '$icon.default',
  '[data-disabled] &': { color: 'CurrentColor' }
});

type SubTriggerProps = ComponentProps<typeof StyledSubTrigger> & {
  children: ReactNode;
  icon?: ReactElement;
};

const SubTrigger = ({ children, icon, ...props }: SubTriggerProps) => {
  return (
    <StyledSubTrigger {...props}>
      {children}
      <StyledSubTriggerIcon>
        {icon ? React.cloneElement(icon) : <ChevronRightIcon />}
      </StyledSubTriggerIcon>
    </StyledSubTrigger>
  );
};

const StyledLabel = styled(DropdownMenuPrimitive.Label, {
  padding: '$4 $6',
  fontSize: '$xs',
  fontWeight: '$7',
  lineHeight: '$xs',
  color: '$text.muted',
  textTransform: 'uppercase'
});

const StyledSeparator = styled(DropdownMenuPrimitive.Separator, {
  height: 1,
  backgroundColor: '$border.neutral.subtle',
  margin: '$2 0'
});

const StyledItemIndicator = styled(DropdownMenuPrimitive.ItemIndicator, {
  position: 'absolute',
  right: '$6',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center'
});

const contentStyles = {
  minWidth: 234,
  backgroundColor: '$bg.neutral.surface.default',
  padding: '$4 0',
  borderRadius: '$xl',
  boxShadow: '0px 1px 1px 0px $colors$shadow.subtle, 0px 2px 5px 0px $colors$shadow.subtle, 0px 8px 12px 0px $colors$shadow.subtle',
  border: '0.5px solid $colors$border.neutral.default',
  '@media (prefers-reduced-motion: no-preference)': {
    animationDuration: '400ms',
    animationTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
    willChange: 'transform, opacity',
    '&[data-state="open"]': {
      '&[data-side="top"]': { animationName: slideDownAndFade },
      '&[data-side="right"]': { animationName: slideLeftAndFade },
      '&[data-side="bottom"]': { animationName: slideUpAndFade },
      '&[data-side="left"]': { animationName: slideRightAndFade }
    }
  },
  variants: {
    size: {
      sm: {
        [`& ${StyledItem}`]: smallItemStyles,
        [`& ${StyledCheckboxItem}`]: smallItemStyles,
        [`& ${StyledRadioItem}`]: smallItemStyles,
        [`& ${StyledSubTrigger}`]: smallItemStyles
      },
      md: {
        [`& ${StyledItem}`]: mediumItemStyles,
        [`& ${StyledCheckboxItem}`]: mediumItemStyles,
        [`& ${StyledRadioItem}`]: mediumItemStyles,
        [`& ${StyledSubTrigger}`]: mediumItemStyles
      }
    }
  },
  defaultVariants: {
    size: 'md'
  }
};

const StyledSubContent = styled(DropdownMenuPrimitive.SubContent, {
  ...contentStyles
});

const SubContent = (props) => {
  const size = useContext(DropdownContext);
  return (
    <DropdownMenuPrimitive.Portal>
      <StyledSubContent {...props} {...size} />
    </DropdownMenuPrimitive.Portal>
  );
};

const StyledContent = styled(DropdownMenuPrimitive.Content, {
  ...contentStyles
});

type ContentProps = ComponentProps<typeof StyledContent> & {
  children: ReactNode;
  showArrow?: boolean;
};

const Content = ({ children, showArrow, ...props }: ContentProps) => {
  const size = useContext(DropdownContext);
  return (
    <DropdownMenuPrimitive.Portal>
      <StyledContent {...props} {...size}>
        {children}
        {showArrow && <StyledArrow />}
      </StyledContent>
    </DropdownMenuPrimitive.Portal>
  );
};

type DropdownRootProps = {
  children: ReactNode;
  size?: 'sm' | 'md';
} & ComponentProps<typeof DropdownMenuPrimitive.Root>;

const DropdownRoot = ({ children, ...props }: DropdownRootProps) => {
  return (
    <DropdownProvider size={props.size}>
      <DropdownMenuPrimitive.Root {...props}>
        {children}
      </DropdownMenuPrimitive.Root>
    </DropdownProvider>
  );
};

const DropdownMenuTrigger = styled(DropdownMenuPrimitive.Trigger);

export const DropdownMenu = DropdownRoot;
export const DropdownMenuContent = Content;
export const DropdownMenuItem = StyledItem;
export const DropdownMenuCheckboxItem = StyledCheckboxItem;
export const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup;
export const DropdownMenuRadioItem = StyledRadioItem;
export const DropdownMenuItemIndicator = StyledItemIndicator;
export const DropdownMenuLabel = StyledLabel;
export const DropdownMenuSeparator = StyledSeparator;
export const DropdownMenuSub = DropdownMenuPrimitive.Sub;
export const DropdownMenuSubTrigger = SubTrigger;
export const DropdownMenuSubContent = SubContent;
export { DropdownMenuTrigger };
