import { useContext, useEffect } from 'react';
import { HeadContext, applyHead, buildHead } from './head';

/** Sets the page's title, description, canonical link, sharing tags and structured data. */
export default function Seo(props) {
  const report = useContext(HeadContext);
  const head = buildHead(props);
  // Prerendering: hand the tags to the build script.
  if (report) report(head);
  const key = JSON.stringify(head);
  useEffect(() => {
    applyHead(JSON.parse(key));
  }, [key]);
  return null;
}
