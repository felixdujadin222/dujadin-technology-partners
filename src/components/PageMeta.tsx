import { useEffect } from 'react';
import { SITE_CONFIG } from '../config/site';

interface PageMetaProps {
  title: string;
  description: string;
}

/**
 * Updates document title and meta description per route for SEO.
 */
export function PageMeta({ title, description }: PageMetaProps) {
  useEffect(() => {
    document.title = `${title} | ${SITE_CONFIG.companyName}`;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', description);
  }, [title, description]);

  return null;
}
