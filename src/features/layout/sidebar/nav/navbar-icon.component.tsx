import { LucideIcon } from 'lucide-react';

interface NavbarIconComponentProps {
  icon: LucideIcon;
  matched: boolean;
}

const NavbarIconComponent = (props: NavbarIconComponentProps) => {
  return (
    <div
      className={`bg-primary-100 dark:bg-primary-1200 rounded-lg p-1.5 ${props.matched && 'bg-primary-600! dark:bg-primary-500!'}`}
    >
      <props.icon
        className={`text-primary-600 dark:text-primary-400 h-5 w-5 ${props.matched && 'text-white! dark:text-white!'}`}
      />
    </div>
  );
};

export default NavbarIconComponent;
