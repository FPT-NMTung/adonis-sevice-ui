import { ReactNode } from 'react';
import { CsHeader } from '@/components/text/cs-paragraph.tsx';

const Page = (props: { children?: ReactNode }) => {
  return <div className={'relative'}>{props.children}</div>;
};

const PageHeader = (props: { children?: ReactNode }) => {
  return (
    <div className={'bg-light-mode-bg-2 dark:bg-dark-mode-bg-2 border-light-mode-border dark:border-dark-mode-border sticky top-0 z-20 flex w-full flex-row items-center justify-between border-b px-4 py-3'}>
      {props.children}
    </div>
  );
};

const PageTitle = (props: { children?: ReactNode }) => {
  return (
    <div>
      <CsHeader level={2}>{props.children}</CsHeader>
    </div>
  );
};

const PageButtonGroup = (props: { children?: ReactNode }) => {
  return <div className={'flex flex-row gap-2'}>{props.children}</div>;
};

const PageBody = (props: { children?: ReactNode }) => {
  return <div className={'flex flex-col gap-3 p-4'}>{props.children}</div>;
};

const PageFilter = (props: { children?: ReactNode }) => {
  return <div>{props.children}</div>;
};

const PageFooter = (props: { children?: ReactNode }) => {
  return <div>{props.children}</div>;
};

Page.Header = PageHeader;
Page.Title = PageTitle;
Page.ButtonGroup = PageButtonGroup;
Page.Body = PageBody;
Page.Footer = PageFooter;
Page.Filter = PageFilter;

export default Page;
