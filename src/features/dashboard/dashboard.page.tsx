import { MessageCircle, Users, Wallet, FileText, TrendingUp, Heart } from 'lucide-react';
import { Link } from '@tanstack/react-router';

const features = [
  {
    icon: MessageCircle,
    title: 'Chat',
    description: 'Nhắn tin riêng tư và bảo mật với bạn bè',
    color: 'bg-blue-100 dark:bg-blue-900/30',
    iconColor: 'text-blue-500',
    href: '/chat',
    badge: 'Sắp ra mắt',
  },
  {
    icon: Users,
    title: 'Mạng xã hội',
    description: 'Kết nối, chia sẻ trong cộng đồng nhỏ',
    color: 'bg-green-100 dark:bg-green-900/30',
    iconColor: 'text-green-500',
    href: '/social',
    badge: 'Sắp ra mắt',
  },
  {
    icon: Wallet,
    title: 'Tài chính',
    description: 'Theo dõi thu chi, quản lý ngân sách',
    color: 'bg-amber-100 dark:bg-amber-900/30',
    iconColor: 'text-amber-500',
    href: '/finance',
    badge: 'Sắp ra mắt',
  },
  {
    icon: FileText,
    title: 'Blog',
    description: 'Viết và chia sẻ câu chuyện của bạn',
    color: 'bg-purple-100 dark:bg-purple-900/30',
    iconColor: 'text-purple-500',
    href: '/blog',
    badge: 'Sắp ra mắt',
  },
];

const DashboardPage = () => {
  const username = localStorage.getItem('username') || 'bạn';

  return (
    <div className={'flex flex-col gap-6 p-6'}>
      {/* Welcome section */}
      <div className={'bg-gradient-to-r from-primary-500 to-primary-700 rounded-2xl p-6 text-white'}>
        <div className={'flex items-center gap-3 mb-2'}>
          <Heart className={'h-6 w-6'} />
          <h1 className={'text-2xl font-bold'}>Xin chào, {username}!</h1>
        </div>
        <p className={'text-primary-100 text-sm'}>
          Chào mừng bạn đến với Adonis Service — nền tảng số all-in-one dành riêng cho bạn.
        </p>
        <div className={'mt-4 flex gap-2'}>
          <div className={'bg-white/20 rounded-lg px-3 py-1'}>
            <span className={'text-xs font-medium'}>🎉 Mới tham gia</span>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className={'grid grid-cols-2 lg:grid-cols-4 gap-4'}>
        {[
          { label: 'Tin nhắn', value: '0', icon: MessageCircle, color: 'text-blue-500' },
          { label: 'Kết nối', value: '0', icon: Users, color: 'text-green-500' },
          { label: 'Giao dịch', value: '0', icon: TrendingUp, color: 'text-amber-500' },
          { label: 'Bài viết', value: '0', icon: FileText, color: 'text-purple-500' },
        ].map((stat) => (
          <div
            key={stat.label}
            className={'bg-light-mode-bg-1 dark:bg-dark-mode-bg-1 border-light-mode-border dark:border-dark-mode-border rounded-xl border p-4'}
          >
            <div className={'flex items-center justify-between mb-2'}>
              <p className={'text-xs text-gray-500 dark:text-gray-400'}>{stat.label}</p>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </div>
            <p className={'text-2xl font-bold text-gray-800 dark:text-gray-100'}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Features grid */}
      <div>
        <h2 className={'text-base font-bold text-gray-800 dark:text-gray-100 mb-4'}>
          Khám phá tính năng
        </h2>
        <div className={'grid grid-cols-1 md:grid-cols-2 gap-4'}>
          {features.map((feature) => (
            <Link key={feature.title} to={feature.href}>
              <div className={'bg-light-mode-bg-1 dark:bg-dark-mode-bg-1 border-light-mode-border dark:border-dark-mode-border rounded-xl border p-5 hover:shadow-md transition-shadow cursor-pointer group'}>
                <div className={'flex items-start justify-between mb-3'}>
                  <div className={`${feature.color} rounded-lg p-2.5`}>
                    <feature.icon className={`h-5 w-5 ${feature.iconColor}`} />
                  </div>
                  <span className={'text-xs bg-primary-100 dark:bg-primary-1200 text-primary-600 dark:text-primary-400 rounded-full px-2 py-0.5 font-medium'}>
                    {feature.badge}
                  </span>
                </div>
                <h3 className={'text-sm font-bold text-gray-800 dark:text-gray-100 mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors'}>
                  {feature.title}
                </h3>
                <p className={'text-xs text-gray-500 dark:text-gray-400'}>{feature.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
