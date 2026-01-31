import type { FC, PropsWithChildren } from 'react';
import { Checkbox as CkCheckbox } from '@chakra-ui/react';

type Props = PropsWithChildren<{
  name?: string;
  rootProps?: CkCheckbox.RootProps;
  controlProps?: CkCheckbox.ControlProps;
  labelProps?: CkCheckbox.LabelProps;
}>;

const Checkbox: FC<Props> = ({ children, name, ...props }) => {
  return (
    <CkCheckbox.Root
      cursor="pointer"
      display="flex"
      alignItems="center"
      name={name}
      {...props.rootProps}
    >
      <CkCheckbox.HiddenInput name={name} />
      <CkCheckbox.Control {...props.controlProps} />
      <CkCheckbox.Label {...props.labelProps}>{children}</CkCheckbox.Label>
    </CkCheckbox.Root>
  );
};

export default Checkbox;
