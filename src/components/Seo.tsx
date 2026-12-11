import { Helmet } from 'react-helmet-async';

export function Seo({ title, description, path = '' }: { title: string; description: string; path?: string }) {
  const url = `https://alexmorgan.dev${path}`;
  return <Helmet><title>{title} — Josh Brandon Cabonilas</title><meta name="description" content={description}/><link rel="canonical" href={url}/><meta property="og:title" content={`${title} — Josh Brandon Cabonilas`}/><meta property="og:description" content={description}/><meta property="og:type" content="website"/><meta property="og:url" content={url}/><meta property="og:image" content="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85"/><meta name="twitter:card" content="summary_large_image"/></Helmet>;
}
