import * as React from 'react';
import { Outlet, createRootRoute } from '@tanstack/react-router';
import App from '@/app';

export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: () => (
    <div className={'flex flex-col items-center justify-center h-screen gap-4'}>
      <h1 className={'text-4xl font-bold text-primary-500'}>404</h1>
      <p className={'text-gray-600'}>Không tìm thấy trang</p>
      <a className={'text-primary-500 hover:underline'} href={'/'}>
        Về trang chủ
      </a>
    </div>
  ),
});

function RootComponent() {
  return (
    <React.Fragment>
      <App />
      <Outlet />
    </React.Fragment>
  );
}
