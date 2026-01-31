import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';
import SVG from 'react-inlinesvg';
import type { ListCollection } from '@chakra-ui/react';
import {
  Box,
  Button,
  createListCollection,
  Flex,
  Input,
  Portal,
  Select,
  Text,
} from '@chakra-ui/react';
import { LucideCheck } from 'lucide-react';

import Scroller from '@/components/ui/scroller';

// Base interface for select items
export type SelectItem = {
  label: string;
  value: string;
  [key: string]: unknown;
};

// Type for the value change event details
export type SelectValueChangeDetails<T extends SelectItem> = {
  items: T[];
  value: string[];
};

type Props<T extends SelectItem = SelectItem> = {
  collection: ListCollection<T>;
  placeholder?: string;
  value?: T[];
  onValueChange?: (details: SelectValueChangeDetails<T>) => void;
  disabled?: boolean;
  invalid?: boolean;
  required?: boolean;
  multiple?: boolean;
  name?: string;
  valueRenderer?: (value: T[] | undefined) => ReactNode;
  optionRenderer?: (item: T) => ReactNode;
  rootProps?: Omit<
    Select.RootProps,
    | 'collection'
    | 'value'
    | 'onValueChange'
    | 'disabled'
    | 'invalid'
    | 'required'
    | 'multiple'
    | 'name'
  >;
  triggerProps?: Select.TriggerProps;
  searchable?: boolean;
  onCreateClick?: () => void;
};

// Checkmark component for selected state
const CheckmarkIcon = () => (
  <Box
    w="1.6rem"
    h="1.6rem"
    borderRadius="50%"
    display="flex"
    alignItems="center"
    justifyContent="center"
    flexShrink={0}
  >
    <LucideCheck />
  </Box>
);

const SelectBase = <T extends SelectItem = SelectItem>({
  collection,
  placeholder = 'Select an option',
  value = [],
  onValueChange,
  disabled = false,
  invalid = false,
  required = false,
  multiple = false,
  name,
  valueRenderer,
  optionRenderer,
  triggerProps,
  rootProps,
  searchable = false,
  onCreateClick,
}: Props<T>) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const filteredItems = useMemo(() => {
    if (!searchable || !searchQuery.trim()) {
      return collection.items;
    }

    const query = searchQuery.toLowerCase().trim();
    return collection.items.filter((item) => item.label.toLowerCase().includes(query));
  }, [collection.items, searchable, searchQuery]);

  const filteredCollection = useMemo(() => {
    if (!searchable || !searchQuery.trim()) {
      return collection;
    }

    return createListCollection({
      items: filteredItems,
      itemToString: (item) => item.label,
      itemToValue: (item) => item.value,
    });
  }, [collection, searchable, searchQuery, filteredItems]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleCreateClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSearchQuery('');
    setIsOpen(false);
    onCreateClick?.();
  };

  return (
    <Select.Root
      collection={filteredCollection}
      value={value.map((item) => item.value)}
      onValueChange={(details) => {
        setSearchQuery('');
        setIsOpen(false);
        onValueChange?.(details);
      }}
      open={isOpen}
      onOpenChange={({ open }) => setIsOpen(open)}
      disabled={disabled}
      invalid={invalid}
      required={required}
      multiple={multiple}
      name={name}
      w="100%"
      {...rootProps}
    >
      <Select.HiddenSelect />
      <Select.Control>
        <Select.Trigger display="grid" gridTemplateColumns="1fr 1.6rem" {...triggerProps}>
          {valueRenderer ? valueRenderer(value) : <Select.ValueText placeholder={placeholder} />}

          <Select.IndicatorGroup alignSelf="center">
            <Select.Indicator>
              <Box w="1.6rem" h="1.6rem" display="flex" alignItems="center" justifyContent="center">
                <SVG src="/icons/filled-chevron-left.svg" className="chevron-icon" />
              </Box>
            </Select.Indicator>
          </Select.IndicatorGroup>
        </Select.Trigger>
      </Select.Control>

      <Portal>
        <Select.Positioner zIndex={'100000 !important'}>
          <Select.Content minW="13.1rem" display="flex" flexDirection="column">
            {(searchable || onCreateClick) && (
              <Box display="flex" flexDirection="column">
                {searchable && (
                  <Input
                    value={searchQuery}
                    onChange={handleSearchChange}
                    placeholder="Search..."
                  />
                )}
                {onCreateClick && (
                  <Button
                    type="button"
                    onClick={handleCreateClick}
                    w="100%"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                  >
                    <Text as="span">+</Text>
                  </Button>
                )}
              </Box>
            )}
            <Scroller wrapperProps={{ h: '100%' }}>
              {filteredItems.length === 0 ? (
                <Text>No results found</Text>
              ) : (
                filteredItems.map((item) => {
                  const isSelected = value.some(
                    (selectedItem) => selectedItem.value === item.value
                  );

                  return (
                    <Box key={item.value}>
                      <Select.Item item={item} cursor="pointer">
                        <Flex w="100%" justifyContent="space-between" alignItems="center">
                          {optionRenderer ? optionRenderer(item) : <Text>{item.label}</Text>}
                          {isSelected && <CheckmarkIcon />}
                        </Flex>
                      </Select.Item>
                    </Box>
                  );
                })
              )}
            </Scroller>
          </Select.Content>
        </Select.Positioner>
      </Portal>
    </Select.Root>
  );
};

export default SelectBase;
