import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
    title: string;
    description: string;
    keywords?: string;
    image?: string;
    url?: string;
    type?: string;
}

export const SEO: React.FC<SEOProps> = ({
    title,
    description,
    keywords,
    image,
    url,
    type = 'website'
}) => {
    const siteTitle = 'Cloudpad';
    const fullTitle = title === siteTitle ? title : `${title} | ${siteTitle}`;
    const defaultImage = '/og-image.png'; // We should ensure this exists or use a placeholder
    const metaImage = image || defaultImage;

    return (
        <Helmet>
            {/* Standard metadata tags */}
            <title>{fullTitle}</title>
            <meta name='description' content={description} />
            {keywords && <meta name='keywords' content={keywords} />}

            {/* Facebook tags */}
            <meta property='og:type' content={type} />
            <meta property='og:title' content={fullTitle} />
            <meta property='og:description' content={description} />
            {url && <meta property='og:url' content={url} />}
            <meta property='og:image' content={metaImage} />

            {/* Twitter tags */}
            <meta name='twitter:creator' content={siteTitle} />
            <meta name='twitter:card' content='summary_large_image' />
            <meta name='twitter:title' content={fullTitle} />
            <meta name='twitter:description' content={description} />
            <meta name='twitter:image' content={metaImage} />
        </Helmet>
    );
};
