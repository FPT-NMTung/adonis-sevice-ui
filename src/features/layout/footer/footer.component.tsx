import { CsDescription } from '@/components/text/cs-paragraph.tsx';

const FooterComponent = () => {
  return (
    <footer>
      <div className={'text-center text-gray-500 italic dark:text-gray-300'}>
        <CsDescription className={'text-[10px]!'}>
          © {new Date().getFullYear()} Adonis Service. All rights reserved.
        </CsDescription>
      </div>
    </footer>
  );
};

export default FooterComponent;
