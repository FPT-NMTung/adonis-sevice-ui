import { createFileRoute } from '@tanstack/react-router';
import ComingSoonComponent from '@/features/coming-soon/coming-soon.component.tsx';
import { Wallet } from 'lucide-react';

export const Route = createFileRoute('/(app)/_layout/finance')({
  component: RouteComponent,
});

function RouteComponent() {
  return <ComingSoonComponent icon={Wallet} title={'Quản lý tài chính'} description={'Theo dõi thu chi, lập ngân sách và quản lý tài chính cá nhân hiệu quả.'} />;
}
