import { ChevronRightIcon } from '@sparrowengg/twigs-react-icons';
import { prefixClassName } from '@src/utils';
import React, { KeyboardEvent, useMemo } from 'react';
import { Box } from '../box';
import { Flex } from '../flex';
import { CircleLoader } from '../loader';
import { styled } from '../stitches.config';
import { Text } from '../text';
import { CascaderNode } from './cascader-node';
import { buildSelectionPath } from './cascader-utils';
import { useCascaderValue } from './use-value';

const StyledItem = styled('li', {
  padding: '$3 $6',
  height: '32px',
  outlineColor: '$border.control.focus',
  outlineOffset: '-1px',
  cursor: 'default',

  '&:hover': {
    backgroundColor: '$bg.support.overlay.subtle'
  },

  '&:focus-visible': {
    outlineWidth: '1px'
  },

  variants: {
    highlight: {
      default: {},
      'current-selection': {
        backgroundColor: '$bg.brand.overlay.emphasis'
      },
      'previous-selection': {
        backgroundColor: '$bg.brand.overlay.subtle'
      }
    },
    focused: {
      true: {
        outline: '1px solid $colors$border.control.focus',
        backgroundColor: '$bg.brand.overlay.default'
      }
    },
    disabled: {
      true: {
        cursor: 'not-allowed',
        opacity: 0.6,

        '&:hover': {
          backgroundColor: 'transparent'
        }
      }
    }
  }
});

export const CascaderListItem = ({
  option,
  pathIndex,
  itemIndex,
  isSelected
}: {
  option: CascaderNode;
  pathIndex: number;
  itemIndex: number;
  isSelected: boolean;
}) => {
  const {
    rootNode,
    focusedItem,
    selectionPath,
    handleChange,
    closePopover,
    setSelectedNode,
    setFocusedItem,
    getInputRef,
    fetchDataForNode
  } = useCascaderValue();
  const node = rootNode?.findNode(option.value);

  const hasOptions = option.getChildren()?.length > 0;

  const handleSelection = async (isMouseClick = false) => {
    if (!node || node.disabled) return;

    setSelectedNode(node);
    setFocusedItem({
      node,
      isMouseClick
    });

    if (node.shouldFetchOptions && !node.dataFetched) {
      fetchDataForNode(node);
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLLIElement>) => {
    e.preventDefault();
    const input = getInputRef();
    if (input) {
      input.focus();
    }
    handleSelection(true);
  };

  const highlight = useMemo(() => {
    if (
      selectionPath[pathIndex]?.value === option.value
      && pathIndex === selectionPath.length - 1
    ) {
      return 'current-selection';
    }

    if (selectionPath[pathIndex]?.value === option.value) {
      return 'previous-selection';
    }

    return 'default';
  }, [selectionPath, pathIndex, itemIndex]);

  const handleKeyDown = (e: KeyboardEvent<HTMLLIElement>) => {
    switch (e.key) {
      case ' ': {
        handleSelection();
        break;
      }
      case 'Enter': {
        handleSelection();
        handleChange(
          option.getData(),
          buildSelectionPath(rootNode?.findNode(option.value))
        );
        closePopover();
        break;
      }
      default: {
        break;
      }
    }
  };

  const inSelection = selectionPath[pathIndex]?.value === option.value;

  return (
    <StyledItem
      key={option.value}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      highlight={highlight}
      data-is-selected={isSelected}
      data-in-selection={inSelection}
      data-value={option.value}
      role="treeitem"
      aria-selected={selectionPath.at(-1)?.value === option.value}
      aria-expanded={hasOptions && inSelection ? 'true' : 'false'}
      focused={
        focusedItem?.node?.value === option.value && !focusedItem.isMouseClick
      }
      className={prefixClassName('cascader__list-item')}
      disabled={option.disabled}
    >
      <Flex
        alignItems="center"
        justifyContent="space-between"
        css={{
          width: '100%'
        }}
        className={prefixClassName('cascader__list-item-content')}
      >
        <Text
          className={prefixClassName('cascader__list-item-text')}
          css={{
            color: '$text.strong'
          }}
        >
          {option.label}
        </Text>
        {node?.loading ? (
          <CircleLoader color="secondary" />
        ) : (
          <>
            {(hasOptions || node?.shouldFetchOptions) && (
              <Box
                css={{
                  color: inSelection ? '$icon.default' : '$icon.subtle'
                }}
              >
                <ChevronRightIcon
                  size={20}
                  className={prefixClassName('cascader__list-item-icon')}
                />
              </Box>
            )}
          </>
        )}
      </Flex>
    </StyledItem>
  );
};
