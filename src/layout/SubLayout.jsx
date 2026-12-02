import { usePathname } from 'next/navigation';
import MainFooter from './footer';
import MainHeader from './header';
import MobileMenu from './mobileMenu';
import TapTop from './tapTop';

const SubLayout = ({ children }) => {
  const pathname = usePathname();
  // Hide mobile menu on collection, shop and product detail pages
  const isCollectionPage =
    pathname?.includes('/collection') ||
    pathname?.includes('/shop') ||
    pathname?.includes('/product');
  const isOrderSuccessPage = pathname?.includes('/order-success');
  const isNegotiatePage = pathname?.includes('/negotiate-with-ai');

  return (
    <>
      {!isOrderSuccessPage && <MainHeader />}
      {!isOrderSuccessPage && !isCollectionPage && !isNegotiatePage && <MobileMenu />}
      <main style={isNegotiatePage ? { minHeight: 0 } : { minHeight: '100vh' }}>
        {children}
      </main>
      {!isNegotiatePage && <TapTop />}
      {!isOrderSuccessPage && !isNegotiatePage && <MainFooter />}
    </>
  );
};

export default SubLayout;
