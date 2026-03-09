import { Link, MatchRoute } from '@tanstack/react-router';
import { SubItemMenuSidebar } from '@/configs/menu-sidebar.ts';
import { CsParagraph } from '@/components/text/cs-paragraph.tsx';

interface NavbarSectionSubItemComponentProps {
  item: SubItemMenuSidebar;
}

const NavbarSectionSubItemComponent = (props: NavbarSectionSubItemComponentProps) => {
  return (
    <MatchRoute fuzzy={true} to={props.item.url}>
      {(params) => {
        const isMatch = !!params;

        return (
          <Link to={props.item.url}>
            <CsParagraph
              className={`cursor-pointer rounded-md px-2.5 py-1.5 ${isMatch ? 'text-primary-700! dark:text-primary-300! bg-primary-100 dark:bg-primary-1200' : 'dark:hover:bg-dark-mode-bg-2 hover:bg-gray-200/50'}`}
            >
              {props.item.title}
            </CsParagraph>
          </Link>
        );
      }}
    </MatchRoute>
  );
};

export default NavbarSectionSubItemComponent;
