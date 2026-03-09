import { useFieldContext } from '@/components/form';
import CsInputText from '@/components/input/cs-input-text.tsx';
import { FieldInputTextProps } from '@/components/form/fields/field.types.ts';

const FieldInputText = (props: FieldInputTextProps) => {
  const field = useFieldContext<string>();

  const handleChange = (value: string) => {
    field.handleChange(value);
  };

  const handleBlur = () => {
    field.handleBlur();
  };

  const errorMessages = field.state.meta.errors.map((e) => e.message).join('; ');

  return (
    <CsInputText
      className={props.className}
      description={props.description}
      error={!field.state.meta.isValid ? errorMessages : undefined}
      isDisabled={props.isDisabled}
      isReadOnly={props.isReadOnly}
      isRequired={props.isRequired}
      label={props.label}
      name={field.name}
      placeholder={props.placeholder}
      type={props.type}
      value={field.state.value}
      onBlur={handleBlur}
      onChange={handleChange}
    />
  );
};

export default FieldInputText;
