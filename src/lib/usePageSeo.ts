import { useEffect } from 'react';
import { SHOP_DATA } from '../data/shop';

interface SeoOptions {
  title: string;
  description: string;
}

export function usePageSeo({ title, description }: SeoOptions) {
  useEffect(() => {
    document.title = title;

    let metaDesc = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = description;

    const scriptId = 'aurelle-jewelrystore-ldjson';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'JewelryStore',
      name: SHOP_DATA.brand.name,
      description: SHOP_DATA.brand.tagline,
      telephone: SHOP_DATA.contact.phone,
      email: SHOP_DATA.contact.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: SHOP_DATA.contact.address,
        addressLocality: SHOP_DATA.contact.city,
      },
      sameAs: SHOP_DATA.contact.socials.map((s) => s.href),
    });
  }, [title, description]);
}
