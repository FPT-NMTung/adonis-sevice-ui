import { ActionIcon, ActionIconVariant, DefaultMantineColor, MantineRadius, MantineSize } from '@mantine/core';
import { ReactNode } from 'react';
import { CsButtonProps } from '@/components/buttons/cs-button.tsx';
import { useAppSelector } from '@/hooks/redux-hook.ts';

export interface CsButtonIconProps extends CsButtonProps {
  icon: ReactNode;
  size?: MantineSize;
  variant?: ActionIconVariant;
  color?: DefaultMantineColor;
  radius?: MantineRadius;
}

const CsButtonIcon = (props: CsButtonIconProps) => {
  const darkMode = useAppSelector((state) => state.darkMode.value);
  const mode = darkMode === 'dark' ? 'light' : 'filled';

  return (
    <ActionIcon
      className={props.className}
      color={props.color}
      disabled={props.isDisabled}
      loaderProps={{ type: 'dots' }}
      loading={props.isLoading}
      radius={props.radius || 'md'}
      size={props.size || 'lg'}
      type={props.type || 'button'}
      variant={props.variant ? props.variant : mode}
      onClick={props.onClick}
    >
      {props.icon}
    </ActionIcon>
  );
};

export default CsButtonIcon;
