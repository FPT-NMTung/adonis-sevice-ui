import { Collapse } from '@mantine/core';
import { Link, MatchRoute } from '@tanstack/react-router';
import { Fragment } from 'react';
import { ChevronRight } from 'lucide-react';
import { MenuSidebar } from '@/configs/menu-sidebar.ts';
import NavbarSectionSubItemComponent from '@/features/layout/sidebar/nav/navbar-section-sub-item.component.tsx';
import NavbarIconComponent from '@/features/layout/sidebar/nav/navbar-icon.component.tsx';
import { CsParagraph } from '@/components/text/cs-paragraph.tsx';

interface NavbarSectionItemComponentProps {
  item: MenuSidebar;
  active: boolean;
  onOpenClose: (value: string | undefined) => void;
}

const NavbarSectionItemComponent = (props: NavbarSectionItemComponentProps) => {
  const handleToggle = () => {
    if (props.active) {
      props.onOpenClose(undefined);
    } else {
      props.onOpenClose(props.item.title);
    }
  };

  return (
    <div>
      <MatchRoute fuzzy={true} to={props.item.url}>
        {(params) => {
          const isMatch = !!params;

          return (
            <Fragment>
              {props.item.type === 'single' && (
                <Link
                  className={`flex w-full cursor-pointer items-center gap-3 rounded-md px-1.5 py-1.5 ${isMatch ? 'bg-primary-100 dark:bg-primary-1200' : 'hover:bg-light-mode-bg-2! dark:hover:bg-dark-mode-bg-2!'}`}
                  to={props.item.url}
                  onClick={handleToggle}
                >
                  <NavbarIconComponent icon={props.item.icon} matched={isMatch} />
                  <CsParagraph
                    className={`grow text-left ${isMatch && 'text-primary-700! dark:text-primary-300! font-semibold'}`}
                  >
                    {props.item.title}
                  </CsParagraph>
                </Link>
              )}
              {props.item.type === 'group' && (
                <button
                  className={`flex w-full cursor-pointer items-center gap-3 rounded-md px-1.5 py-1.5 ${isMatch ? 'bg-primary-100 dark:bg-primary-1200' : 'hover:bg-light-mode-bg-2! dark:hover:bg-dark-mode-bg-2!'}`}
                  onClick={handleToggle}
                >
                  <NavbarIconComponent icon={props.item.icon} matched={isMatch} />
                  <CsParagraph
                    className={`grow text-left ${isMatch && 'text-primary-700! dark:text-primary-300! font-semibold'}`}
                  >
                    {props.item.title}
                  </CsParagraph>
                  <ChevronRight
                    className={`transition-transform duration-300 ${props.active || isMatch ? 'rotate-90' : ''}`}
                    size={15}
                  />
                </button>
              )}
              {props.item.type === 'group' && (
                <Collapse in={props.active || isMatch} transitionDuration={300} transitionTimingFunction={'ease'}>
                  <div className={'flex flex-col gap-1 pt-1 pl-5'}>
                    {props.item.items.map((subItem, index) => (
                      <NavbarSectionSubItemComponent key={index} item={subItem} />
                    ))}
                  </div>
                </Collapse>
              )}
            </Fragment>
          );
        }}
      </MatchRoute>
    </div>
  );
};

export default NavbarSectionItemComponent;
