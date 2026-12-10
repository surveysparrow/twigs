import { styled } from '../stitches.config';
import { Box } from '../box';

export const Day = styled('button', {
  background: '$bg.neutral.surface.default',
  border: '0',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  color: '$text.strong',
  fontWeight: '$5',
  cursor: 'pointer',
  borderRadius: '$round',
  '&:hover': {
    backgroundColor: '$bg.neutral.overlay.default'
  },
  '&:focus-visible': {
    outlineWidth: '2px',
    outlineStyle: 'solid',
    outlineColor: '$border.control.focus',
    outlineOffset: '2px',
    position: 'relative',
    zIndex: 1
  },
  '&[aria-disabled="true"]': {
    cursor: 'not-allowed',
    color: '$text.disabled',
    '&:hover': {
      backgroundColor: '$bg.neutral.surface.default'
    }
  },
  variants: {
    size: {
      lg: {
        height: '$10',
        width: '$10',
        fontSize: '$md'
      },
      md: {
        height: '$8',
        width: '$8',
        fontSize: '$sm'
      },
      sm: {
        height: '$8',
        width: '$8',
        fontSize: '$sm'
      }
    },
    isHidden: {
      true: {
        visibility: 'hidden'
      }
    },
    isToday: {
      true: {
        border: '1px solid $border.support.default'
      }
    },
    isSelected: {
      true: {
        backgroundColor: '$bg.support.surface.default',
        color: '$text.on-color',
        '&:hover': {
          backgroundColor: '$bg.support.surface.default'
        }
      }
    }
  }
});

export const DayContainer = styled(Box, {
  // all of the selected dates in calendar range
  borderRadius: '$round',
  [`& ${Day}`]: {
    borderRadius: '$round'
  },
  // start date of the selected range
  '&[data-selection-start="true"]': {
    backgroundColor: '$bg.support.overlay.default',
    borderTopRightRadius: '0',
    borderBottomRightRadius: '0',
    [`& ${Day}`]: {
      borderRadius: '$round !important',
      background: '$bg.support.surface.default !important',
      color: '$text.on-color !important'
    }
  },
  // end date of the selected range
  '&[data-selection-end="true"]': {
    backgroundColor: '$bg.support.overlay.default',
    borderTopLeftRadius: '0',
    borderBottomLeftRadius: '0',
    [`& ${Day}`]: {
      borderRadius: '$round !important',
      background: '$bg.support.surface.default !important',
      color: '$text.on-color !important'
    }
  },
  '&[data-in-range="true"]': {
    borderRadius: 'none',
    [`& ${Day}`]: {
      borderRadius: '0',
      backgroundColor: '$bg.support.overlay.default',
      color: '$text.strong'
    }
  },
  // first item in a week row of the selected range
  '&[data-in-range="true"]:first-of-type': {
    [`& ${Day}`]: {
      borderTopLeftRadius: '$round',
      borderBottomLeftRadius: '$round'
    }
  },
  // last item in a week row of the selected range
  '&[data-in-range="true"]:last-of-type': {
    [`& ${Day}`]: {
      borderTopRightRadius: '$round',
      borderBottomRightRadius: '$round'
    }
  }
});

export const DaysContainer = styled(Box, {
  padding: '$2 0',
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between'
});

export const DaysRow = styled(Box, {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  height: '$11'
});
