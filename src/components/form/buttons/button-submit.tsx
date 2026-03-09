import { useFormContext } from '@/components/form';
import CsButton, { CsButtonProps } from '@/components/buttons/cs-button.tsx';

export interface ButtonSubmitProps extends CsButtonProps {}

const ButtonSubmit = (props: ButtonSubmitProps) => {
  const form = useFormContext();

  return (
    <form.Subscribe selector={(state) => state.isSubmitting}>
      {(isSubmitting) => (
        <CsButton
          className={props.className}
          isDisabled={props.isDisabled || isSubmitting}
          isLoading={props.isLoading || isSubmitting}
          type={'submit'}
        >
          {props.children || 'Submit'}
        </CsButton>
      )}
    </form.Subscribe>
  );
};

export default ButtonSubmit;
