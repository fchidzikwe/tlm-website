// Mock Next.js modules
export const useRouter = jest.fn(() => ({
  push: jest.fn(),
  pathname: '/',
  query: {},
  asPath: '/',
}));

export const usePathname = jest.fn(() => '/');

export default {
  useRouter,
  usePathname,
};
