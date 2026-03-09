import { createFileRoute } from '@tanstack/react-router';
import ComingSoonComponent from '@/features/coming-soon/coming-soon.component.tsx';
import { Users } from 'lucide-react';

export const Route = createFileRoute('/(app)/_layout/social')({
  component: RouteComponent,
});

function RouteComponent() {
  return <ComingSoonComponent icon={Users} title={'Mạng xã hội'} description={'Kết nối và chia sẻ với bạn bè trong cộng đồng nhỏ của bạn.'} />;
}
