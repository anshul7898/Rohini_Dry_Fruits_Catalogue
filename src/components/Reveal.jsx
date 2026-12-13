import { useState } from 'react';
import { useInView } from '../hooks/useInView';

/**
 * Wraps a section so it rises into place the first time it scrolls into
 * view. The styles live in base.css (.reveal / .is-visible), including the
 * reduced-motion opt-out.
 */
export default function Reveal({
  as: Tag = 'div',
  className = '',
  delay = 0,
  style,
  children,
  ...rest
}) {
  const [element, setElement] = useState(null);
  const visible = useInView(element);
  return (
    <Tag
      ref={setElement}
      className={`reveal${visible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
      style={delay ? { ...style, '--reveal-delay': `${delay}ms` } : style}
      {...rest}
    >
      {children}
    </Tag>
  );
}
