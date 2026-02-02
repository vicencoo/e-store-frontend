import { TextProps } from './types';

export const Text = ({
  Tag = 'p',
  text,
  size = 'text-base',
  font = 'font-normal',
  color,
  onClick,
  ref,
  className = '',
  children,
}: TextProps) => {
  const hasCursorClass = /cursor-/.test(className);
  const cursorClass = hasCursorClass ? '' : 'cursor-default';

  return (
    <Tag
      className={`${size} ${font} ${className} ${color} ${cursorClass}`}
      onClick={onClick}
      ref={ref}
    >
      {children || text}
    </Tag>
  );
};
