import Head from 'next/head';
import Link from 'next/link';
import Layout from '@/components/layout/Layout';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

/**
 * An address that used to be a page, sending its reader to the page that holds
 * the same thing now. A static export has no server to answer 301, so the
 * redirect is a refresh in the head plus a link for anyone who has refresh off;
 * the canonical tells a search engine which address is the real one.
 */
export default function Moved({ to, what }: { to: string; what: string }) {
  const url = `https://zoo.ngo${to}`;
  return (
    <Layout>
      <Head>
        <title>{`${what} has moved | Zoo Labs Foundation`}</title>
        <meta httpEquiv='refresh' content={`0; url=${to}`} />
        <meta name='robots' content='noindex' />
        <link rel='canonical' href={url} />
      </Head>
      <Navbar />
      <section className='container' style={{ paddingBlock: 'var(--section-y-lg)' }}>
        <h1 className='text-3xl md:text-4xl font-bold'>{what} has moved</h1>
        <p className='mt-4 text-secondary'>
          It is now at <Link href={to}>{url}</Link>.
        </p>
      </section>
      <Footer />
    </Layout>
  );
}
