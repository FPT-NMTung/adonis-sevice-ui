import { createFileRoute } from '@tanstack/react-router';
import { Settings } from 'lucide-react';
import ComingSoonComponent from '@/features/coming-soon/coming-soon.component.tsx';

export const Route = createFileRoute('/(app)/_layout/settings')({
  component: RouteComponent,
});

function RouteComponent() {
  return <ComingSoonComponent icon={Settings} title={'Cài đặt'} description={'Tùy chỉnh giao diện, thông báo và các cài đặt tài khoản của bạn.'} />;
}
