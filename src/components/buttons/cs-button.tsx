import { Button } from '@mantine/core';
import { MouseEventHandler, ReactNode } from 'react';
import { useAppSelector } from '@/hooks/redux-hook.ts';

export interface CsButtonProps {
  className?: string;
  isDisabled?: boolean;
  isLoading?: boolean;
  children?: ReactNode;
  type?: 'button' | 'submit' | 'reset';
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

const CsButton = (props: CsButtonProps) => {
  const darkMode = useAppSelector((state) => state.darkMode.value);

  return (
    <Button
      className={props.className}
      disabled={props.isDisabled}
      loaderProps={{ type: 'dots' }}
      loading={props.isLoading}
      radius={'md'}
      size={'sm'}
      type={props.type || 'button'}
      variant={darkMode === 'dark' ? 'light' : 'filled'}
      onClick={props.onClick}
    >
      {props.children || 'Submit'}
    </Button>
  );
};

export default CsButton;
