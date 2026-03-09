import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import LogoComponent from '@/features/layout/sidebar/logo.component.tsx';
import NavbarComponent from '@/features/layout/sidebar/nav/navbar.component.tsx';
import ProfileComponent from '@/features/layout/sidebar/profile.component.tsx';
import HeaderComponent from '@/features/layout/header/header.component.tsx';
import FooterComponent from '@/features/layout/footer/footer.component.tsx';

export const Route = createFileRoute('/(app)/_layout')({
  component: RouteComponent,
  beforeLoad: ({ location }) => {
    const user = localStorage.getItem('username');
    if (!user) {
      throw redirect({
        to: '/login',
        search: { redirect: location.href },
      });
    }
  },
  notFoundComponent: () => (
    <div className={'flex flex-col items-center justify-center h-full min-h-[400px] gap-4'}>
      <h2 className={'text-xl font-bold text-gray-700 dark:text-gray-200'}>Trang không tồn tại</h2>
    </div>
  ),
});

function RouteComponent() {
  return (
    <div className={'relative'}>
      <div
        className={
          'dark:bg-dark-mode-bg-1 bg-light-mode-bg-1 dark:border-dark-mode-border border-light-mode-border fixed top-0 left-0 z-10 flex h-full w-[300px] flex-col items-center gap-0 border-r'
        }
      >
        <LogoComponent />
        <NavbarComponent />
        <FooterComponent />
        <ProfileComponent />
      </div>
      <div className={'flex h-screen flex-col'}>
        <HeaderComponent />
        <main
          className={
            'dark:bg-dark-mode-bg-2 bg-light-mode-bg-2 ml-[300px] min-h-[calc(100vh-56px)] overflow-auto'
          }
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
