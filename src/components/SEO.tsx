import Head from 'next/head';
import { useRouter } from 'next/router';

interface SEOProps {
    title?: string;
    description?: string;
    image?: string;
}

// Fixed on purpose: an outdated env var once pointed every canonical link at a dead address
const SITE_URL = 'https://oguzcantaskin.com.tr';
const SITE_NAME = "Oğuzcan Taşkın";
const DEFAULT_DESCRIPTION = "Level Designer. Crafting player-driven experiences and thoughtful game systems.";
const DEFAULT_IMAGE = "/images/og-image.jpg";

export default function SEO({ title, description, image }: SEOProps) {
    const router = useRouter();
    const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} / Level Designer`;
    const metaDescription = description ?? DEFAULT_DESCRIPTION;
    const metaImage = image || DEFAULT_IMAGE;
    // Each page is its own canonical address, without filters (?category=) or anchors
    const fullUrl = `${SITE_URL}${router.asPath.split(/[?#]/)[0]}`;
    const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

    return (
        <Head>
            <title>{fullTitle}</title>
            <meta name="description" content={metaDescription} />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            {googleSiteVerification && (
                <meta name="google-site-verification" content={googleSiteVerification} />
            )}

            {/* OG */}
            <meta property="og:type" content="website" />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={metaDescription} />
            <meta property="og:image" content={`${SITE_URL}${metaImage}`} />
            <meta property="og:url" content={fullUrl} />
            <meta property="og:site_name" content={SITE_NAME} />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={metaDescription} />
            <meta name="twitter:image" content={`${SITE_URL}${metaImage}`} />

            <link rel="canonical" href={fullUrl} />
            {/* ?v= busts browsers' favicon cache, which ignores normal reloads; bump it when the icon changes */}
            <link rel="icon" href="/favicon.ico?v=3" sizes="48x48" />
            <link rel="icon" href="/icon.png?v=3" type="image/png" sizes="32x32" />
            <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=3" />
        </Head>
    );
}
