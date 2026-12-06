import type { GetServerSideProps } from 'next';
import { urls } from '@/content';

export const getServerSideProps: GetServerSideProps = async () => ({
  redirect: { destination: urls.emirate('dubai'), permanent: true },
});

export default function EmiratesRedirect() {
  return null;
}
