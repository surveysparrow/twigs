import {
  ComponentProps, createContext, forwardRef, useContext
} from 'react';
import { styled } from '../stitches.config';

export const StyledTable = styled('table', {});

export const Tbody = styled('tbody', {});

export const Tr = styled('tr', {
  '&:hover': {
    backgroundColor: '$bg.support.overlay.subtle'
  },
  variants: {
    active: {
      true: {
        backgroundColor: '$bg.brand.overlay.subtle'
      }
    }
  }
});

export const Thead = styled('thead', {
  padding: '$6',
  background: '$bg.neutral.surface.default',

  [`& ${Tr}`]: {
    '&:hover': {
      backgroundColor: 'transparent'
    }
  }
});

export const StyledTh = styled('th', {
  padding: '$6',
  margin: '0',
  fontWeight: '$5',
  fontSize: '$sm',
  lineHeight: '$sm',
  textAlign: 'left',
  '&:last-child': {
    borderRight: 'none'
  },
  variants: {
    border: {
      horizontal: {
        borderBottom: '$borderWidths$xs solid $colors$border.neutral.default'
      },
      vertical: {
        borderRight: '$borderWidths$xs solid $colors$border.neutral.subtle'
      },
      both: {
        borderBottom: '$borderWidths$xs solid $colors$border.neutral.default',
        borderRight: '$borderWidths$xs solid $colors$border.neutral.subtle'
      }
    }
  },
  defaultVariants: {
    border: 'horizontal'
  }
});

export const StyledTd = styled('td', {
  padding: '$6',
  margin: '0',
  fontWeight: '$4',
  color: '$text.default',
  fontSize: '$sm',
  verticalAlign: 'middle',
  cursor: 'pointer',
  '&:last-child': {
    borderRight: 'none'
  },
  variants: {
    border: {
      horizontal: {
        borderBottom: '$borderWidths$xs solid $colors$border.neutral.subtle'
      },
      vertical: {
        borderRight: '$borderWidths$xs solid $colors$border.neutral.subtle'
      },
      both: {
        borderBottom: '$borderWidths$xs solid $colors$border.neutral.subtle',
        borderRight: '$borderWidths$xs solid $colors$border.neutral.subtle'
      }
    }
  },
  defaultVariants: {
    border: 'horizontal'
  }
});

export type TdProps = ComponentProps<typeof StyledTd>;
export type ThProps = ComponentProps<typeof StyledTh>;

const TableContext = createContext<{
  border?: TdProps['border'];
}>({});

export const Td = forwardRef<
  HTMLTableCellElement,
  ComponentProps<typeof StyledTd>
>(({ children, ...props }, ref) => {
  const context = useContext(TableContext);

  return (
    <StyledTd border={context.border} {...props} ref={ref}>
      {children}
    </StyledTd>
  );
});

export const Th = forwardRef<
  HTMLTableCellElement,
  ComponentProps<typeof StyledTh>
>(({ children, ...props }, ref) => {
  const context = useContext(TableContext);

  let { border } = props;
  if (!border) {
    if (context.border === 'vertical') {
      border = 'both';
    } else {
      border = context.border;
    }
  }

  return (
    <StyledTh border={border} {...props} ref={ref}>
      {children}
    </StyledTh>
  );
});

export type TableProps = Omit<ComponentProps<typeof StyledTable>, 'border'> & {
  border?: TdProps['border'];
};

export const Table = forwardRef<HTMLTableElement, TableProps>(
  ({ children, border, ...props }, ref) => {
    return (
      <TableContext.Provider value={{ border }}>
        <StyledTable {...props} ref={ref}>
          {children}
        </StyledTable>
      </TableContext.Provider>
    );
  }
);
