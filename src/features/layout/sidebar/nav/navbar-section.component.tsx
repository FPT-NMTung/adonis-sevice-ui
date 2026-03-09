import { ReactNode } from 'react';
import { CsParagraph } from '@/components/text/cs-paragraph.tsx';

interface NavbarSectionComponentProps {
  title: string;
  children?: ReactNode;
  className?: string;
}

const NavbarSectionComponent = (props: NavbarSectionComponentProps) => {
  return (
    <div className={'navbar-section ' + (props.className || '')}>
      <CsParagraph className={'font-medium text-gray-500! dark:text-gray-400! text-xs! uppercase tracking-wider mb-1'}>
        {props.title}
      </CsParagraph>
      <div className={'mt-1'}>{props.children}</div>
    </div>
  );
};

export default NavbarSectionComponent;
