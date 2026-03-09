import { Link } from '@tanstack/react-router';
import { Heart, MessageCircle, Users, Wallet, FileText, ArrowRight, Shield, Zap, Star } from 'lucide-react';
import ChangeTheme from '@/components/theme/change-theme.tsx';

const features = [
  {
    icon: MessageCircle,
    title: 'Chat bảo mật',
    description: 'Nhắn tin riêng tư với mã hóa đầu cuối, không ai có thể đọc trộm tin nhắn của bạn.',
    color: 'from-blue-400 to-blue-600',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
  },
  {
    icon: Users,
    title: 'Mạng xã hội',
    description: 'Kết nối với bạn bè, chia sẻ khoảnh khắc và xây dựng cộng đồng nhỏ của riêng bạn.',
    color: 'from-green-400 to-green-600',
    bg: 'bg-green-50 dark:bg-green-900/20',
  },
  {
    icon: Wallet,
    title: 'Quản lý tài chính',
    description: 'Theo dõi thu nhập, chi tiêu, lập kế hoạch ngân sách và đạt mục tiêu tài chính cá nhân.',
    color: 'from-amber-400 to-amber-600',
    bg: 'bg-amber-50 dark:bg-amber-900/20',
  },
  {
    icon: FileText,
    title: 'Viết Blog',
    description: 'Chia sẻ kiến thức, câu chuyện và ý tưởng của bạn với thế giới qua blog cá nhân.',
    color: 'from-purple-400 to-purple-600',
    bg: 'bg-purple-50 dark:bg-purple-900/20',
  },
];

const benefits = [
  { icon: Shield, text: 'Bảo mật & riêng tư', desc: 'Dữ liệu được mã hóa, không bán thông tin cá nhân' },
  { icon: Zap, text: 'Nhanh & nhẹ', desc: 'Trải nghiệm mượt mà trên mọi thiết bị' },
  { icon: Star, text: 'Miễn phí hoàn toàn', desc: 'Tất cả tính năng cơ bản đều miễn phí' },
];

const HomePage = () => {
  return (
    <div className={'min-h-screen dark:bg-dark-mode-bg-1 bg-gray-50'}>
      {/* Navigation */}
      <nav className={'sticky top-0 z-50 bg-white/80 dark:bg-dark-mode-bg-1/80 backdrop-blur-md border-b border-gray-200 dark:border-dark-mode-border'}>
        <div className={'max-w-6xl mx-auto px-6 h-16 flex items-center justify-between'}>
          <div className={'flex items-center gap-2'}>
            <div className={'bg-primary-500 rounded-lg p-1.5'}>
              <Heart className={'text-white h-5 w-5'} />
            </div>
            <span className={'font-bold text-primary-600 dark:text-primary-400 text-lg'}>Adonis Service</span>
          </div>
          <div className={'flex items-center gap-3'}>
            <ChangeTheme />
            <Link to={'/login'} search={{}}>
              <button className={'text-sm text-gray-600 dark:text-gray-300 hover:text-primary-500 font-medium px-3 py-1.5 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-1200 transition-colors'}>
                Đăng nhập
              </button>
            </Link>
            <Link to={'/register'}>
              <button className={'text-sm text-white bg-primary-500 hover:bg-primary-600 font-medium px-4 py-1.5 rounded-lg transition-colors'}>
                Đăng ký
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero section */}
      <section className={'max-w-6xl mx-auto px-6 pt-20 pb-16 text-center'}>
        <div className={'inline-flex items-center gap-2 bg-primary-100 dark:bg-primary-1200 rounded-full px-4 py-1.5 mb-6'}>
          <span className={'h-2 w-2 bg-primary-500 rounded-full animate-pulse'} />
          <span className={'text-xs text-primary-600 dark:text-primary-400 font-medium'}>Nền tảng số all-in-one</span>
        </div>

        <h1 className={'text-5xl lg:text-6xl font-black text-gray-900 dark:text-gray-50 mb-6 leading-tight'}>
          Mọi thứ bạn cần,{' '}
          <span className={'bg-gradient-to-r from-primary-500 to-primary-700 bg-clip-text text-transparent'}>
            một nơi duy nhất
          </span>
        </h1>

        <p className={'text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed'}>
          Adonis Service là nền tảng số tích hợp Chat bảo mật, Mạng xã hội, Quản lý tài chính cá nhân và Blog — tất cả trong một ứng dụng duy nhất.
        </p>

        <div className={'flex items-center justify-center gap-4 flex-wrap'}>
          <Link to={'/register'}>
            <button className={'flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-semibold px-8 py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-primary-200 dark:hover:shadow-primary-900'}>
              Bắt đầu miễn phí
              <ArrowRight className={'h-4 w-4'} />
            </button>
          </Link>
          <Link to={'/login'} search={{}}>
            <button className={'flex items-center gap-2 border border-gray-200 dark:border-dark-mode-border bg-white dark:bg-dark-mode-bg-1 text-gray-700 dark:text-gray-300 font-semibold px-8 py-3.5 rounded-xl hover:border-primary-300 dark:hover:border-primary-700 transition-all'}>
              Đăng nhập
            </button>
          </Link>
        </div>

        {/* Stats */}
        <div className={'flex items-center justify-center gap-8 mt-12 flex-wrap'}>
          {[
            { label: 'Tính năng', value: '4+' },
            { label: 'Bảo mật', value: '100%' },
            { label: 'Miễn phí', value: 'Mãi mãi' },
          ].map((stat) => (
            <div key={stat.label} className={'text-center'}>
              <p className={'text-2xl font-black text-primary-500'}>{stat.value}</p>
              <p className={'text-xs text-gray-500 dark:text-gray-400'}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features section */}
      <section className={'bg-white dark:bg-dark-mode-bg-2 py-20'}>
        <div className={'max-w-6xl mx-auto px-6'}>
          <div className={'text-center mb-12'}>
            <h2 className={'text-3xl font-black text-gray-900 dark:text-gray-50 mb-4'}>
              Tính năng nổi bật
            </h2>
            <p className={'text-gray-500 dark:text-gray-400 max-w-xl mx-auto'}>
              Tất cả những gì bạn cần để kết nối, quản lý và chia sẻ trong cuộc sống số.
            </p>
          </div>

          <div className={'grid grid-cols-1 md:grid-cols-2 gap-6'}>
            {features.map((feature) => (
              <div
                key={feature.title}
                className={`${feature.bg} rounded-2xl p-6 border border-transparent hover:border-primary-200 dark:hover:border-primary-800 transition-all`}
              >
                <div className={`bg-gradient-to-br ${feature.color} rounded-xl p-3 w-fit mb-4`}>
                  <feature.icon className={'text-white h-6 w-6'} />
                </div>
                <h3 className={'text-lg font-bold text-gray-800 dark:text-gray-100 mb-2'}>{feature.title}</h3>
                <p className={'text-sm text-gray-500 dark:text-gray-400 leading-relaxed'}>{feature.description}</p>
                <div className={'mt-4'}>
                  <span className={'inline-flex items-center gap-1 text-xs font-medium text-primary-500 bg-primary-50 dark:bg-primary-1300 rounded-full px-3 py-1'}>
                    <span className={'h-1.5 w-1.5 bg-primary-500 rounded-full animate-pulse'} />
                    Sắp ra mắt
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits section */}
      <section className={'max-w-6xl mx-auto px-6 py-20'}>
        <div className={'text-center mb-12'}>
          <h2 className={'text-3xl font-black text-gray-900 dark:text-gray-50 mb-4'}>
            Tại sao chọn Adonis Service?
          </h2>
        </div>
        <div className={'grid grid-cols-1 md:grid-cols-3 gap-6'}>
          {benefits.map((benefit) => (
            <div key={benefit.text} className={'text-center p-6'}>
              <div className={'bg-primary-100 dark:bg-primary-1200 rounded-full p-4 w-fit mx-auto mb-4'}>
                <benefit.icon className={'text-primary-500 h-6 w-6'} />
              </div>
              <h3 className={'font-bold text-gray-800 dark:text-gray-100 mb-2'}>{benefit.text}</h3>
              <p className={'text-sm text-gray-500 dark:text-gray-400'}>{benefit.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA section */}
      <section className={'bg-gradient-to-br from-primary-500 to-primary-700 py-20'}>
        <div className={'max-w-4xl mx-auto px-6 text-center'}>
          <Heart className={'text-white h-10 w-10 mx-auto mb-4'} />
          <h2 className={'text-3xl font-black text-white mb-4'}>Sẵn sàng bắt đầu?</h2>
          <p className={'text-primary-100 mb-8 max-w-md mx-auto'}>
            Đăng ký ngay hôm nay và trải nghiệm nền tảng số all-in-one hoàn toàn miễn phí.
          </p>
          <Link to={'/register'}>
            <button className={'bg-white text-primary-600 font-bold px-10 py-4 rounded-xl hover:bg-primary-50 transition-colors text-sm'}>
              Tạo tài khoản miễn phí →
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className={'bg-white dark:bg-dark-mode-bg-1 border-t border-gray-200 dark:border-dark-mode-border py-8'}>
        <div className={'max-w-6xl mx-auto px-6 flex items-center justify-between flex-wrap gap-4'}>
          <div className={'flex items-center gap-2'}>
            <div className={'bg-primary-500 rounded-lg p-1'}>
              <Heart className={'text-white h-4 w-4'} />
            </div>
            <span className={'text-sm font-bold text-gray-700 dark:text-gray-300'}>Adonis Service</span>
          </div>
          <p className={'text-xs text-gray-400'}>© {new Date().getFullYear()} Adonis Service. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
