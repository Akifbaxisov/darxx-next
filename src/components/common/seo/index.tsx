import React from 'react';
import { Helmet } from 'react-helmet';

type Props = {
    title: string;
    description: string;
    url: string;
    image: string;
    lang?: string;
};

const SEO = ({ title, description, url, image, lang = 'en' }: Props) => {
    const organizationStructuredData = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Darxx.az',
        url: 'https://darxx.az',
        logo: 'https://darxx.az/logo.png',
    };

    const websiteStructuredData = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Darxx.az',
        url: 'https://darxx.az',
        potentialAction: {
            '@type': 'SearchAction',
            target: 'https://darxx.az/search?q={search_term_string}',
            'query-input': 'required name=search_term_string',
        },
    };

    return (
        <Helmet>
            <html lang={lang} />
            <meta httpEquiv="Content-Language" content={lang} />
            <title>{title}</title>
            <meta name="description" content={description} />
            <meta name="robots" content="index, follow" />
            <link rel="canonical" href={url} />
            <link rel="icon" href="/favicon.ico" />
            <meta property="og:type" content="website" />
            <meta property="og:url" content={url} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={image} />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:url" content={url} />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />
            <script type="application/ld+json">{JSON.stringify(organizationStructuredData)}</script>
            <script type="application/ld+json">{JSON.stringify(websiteStructuredData)}</script>
        </Helmet>
    );
};

export default SEO;
