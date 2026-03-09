import { TextInput } from '@mantine/core';
import { ChangeEvent } from 'react';
import { CsInputTextProps } from '@/components/input/cs.types.ts';

const CsInputText = (props: CsInputTextProps) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (props.onChange) {
      props.onChange(event.target.value);
    }
  };

  const handleBlur = () => {
    if (props.onBlur) {
      props.onBlur();
    }
  };

  return (
    <TextInput
      autoComplete={'off'}
      className={props.className}
      description={props.description}
      disabled={props.isDisabled}
      error={props.error}
      label={props.label}
      name={props.name}
      placeholder={props.placeholder}
      readOnly={props.isReadOnly}
      size={'sm'}
      type={props.type || 'text'}
      value={props.value}
      withAsterisk={props.isRequired}
      onBlur={handleBlur}
      onChange={handleChange}
    />
  );
};

export default CsInputText;
