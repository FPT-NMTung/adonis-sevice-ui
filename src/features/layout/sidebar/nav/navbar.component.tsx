import { useState } from 'react';
import { MenuSidebar, menuMainSidebar, menuSystemSidebar } from '@/configs/menu-sidebar.ts';
import NavbarSectionComponent from '@/features/layout/sidebar/nav/navbar-section.component.tsx';
import NavbarSectionItemComponent from '@/features/layout/sidebar/nav/navbar-section-item.component.tsx';

const NavbarComponent = () => {
  const [activeValue, setActiveValue] = useState<string | undefined>(undefined);

  const handleOpenClose = (value: string | undefined) => {
    setActiveValue(value);
  };

  return (
    <nav className={'w-full grow overflow-y-auto px-4 py-2'}>
      <NavbarSectionComponent title={'Ứng dụng'}>
        {menuMainSidebar.map((element: MenuSidebar, index) => (
          <NavbarSectionItemComponent
            key={index}
            active={activeValue === element.title}
            item={element}
            onOpenClose={handleOpenClose}
          />
        ))}
      </NavbarSectionComponent>
      <NavbarSectionComponent className={'mt-6'} title={'Hệ thống'}>
        {menuSystemSidebar.map((element: MenuSidebar, index) => (
          <NavbarSectionItemComponent
            key={index}
            active={activeValue === element.title}
            item={element}
            onOpenClose={handleOpenClose}
          />
        ))}
      </NavbarSectionComponent>
    </nav>
  );
};

export default NavbarComponent;
