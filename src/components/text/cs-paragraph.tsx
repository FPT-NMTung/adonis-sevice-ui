import { Fragment, HTMLAttributes } from 'react';

interface CsHeaderProps extends HTMLAttributes<HTMLHeadingElement> {
  level: 1 | 2 | 3 | 4 | 5 | 6;
}

const CsHeader = (props: CsHeaderProps) => {
  return (
    <Fragment>
      {props.level === 1 && (
        <h1 {...props} className={'text-xl font-bold text-gray-900 dark:text-gray-100 ' + props.className}>
          {props.children}
        </h1>
      )}
      {props.level === 2 && (
        <h2 {...props} className={'text-lg font-bold text-gray-900 dark:text-gray-100 ' + props.className}>
          {props.children}
        </h2>
      )}
      {props.level === 3 && (
        <h3 {...props} className={'text-md font-bold text-gray-900 dark:text-gray-100 ' + props.className}>
          {props.children}
        </h3>
      )}
      {props.level === 4 && (
        <h4 {...props} className={'text-sm font-bold text-gray-900 dark:text-gray-100 ' + props.className}>
          {props.children}
        </h4>
      )}
      {props.level === 5 && (
        <h5 {...props} className={'text-sm font-bold text-gray-900 dark:text-gray-100 ' + props.className}>
          {props.children}
        </h5>
      )}
      {props.level === 6 && (
        <h6 {...props} className={'text-sm font-bold text-gray-900 dark:text-gray-100 ' + props.className}>
          {props.children}
        </h6>
      )}
    </Fragment>
  );
};

interface CsParagraphProps extends HTMLAttributes<HTMLParagraphElement> {}

const CsParagraph = (props: CsParagraphProps) => {
  return (
    <p {...props} className={'text-sm text-gray-800 dark:text-gray-300 ' + props.className}>
      {props.children}
    </p>
  );
};

interface CsDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {}

const CsDescription = (props: CsDescriptionProps) => {
  return (
    <p {...props} className={'text-xs text-gray-600 dark:text-gray-400 ' + props.className}>
      {props.children}
    </p>
  );
};

export type { CsHeaderProps, CsParagraphProps, CsDescriptionProps };
export { CsHeader, CsParagraph, CsDescription };
