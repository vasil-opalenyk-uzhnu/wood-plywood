import styles from './CartPage.module.scss';

import CartList from '../CartList/CartList.jsx';
import CartSummary from '../CartSummary/CartSummary.jsx';

import { useGetCartQuery } from '@/entities/cart';
import { useIsAuthenticated } from '@/entities/session';

import { Section } from '@/shared/ui/Section';
import { useLocale } from '@/shared/lib/i18n';

function CartPage() {
  const locale = useLocale();
  const isAuthenticated = useIsAuthenticated();
  const { data, isLoading } = useGetCartQuery(locale, isAuthenticated);

  return (
    <main>
      <Section title="Shopping Cart" description="OUR CART">
        <div className={styles.container}>
          <CartList items={data?.items} isLoading={isLoading} />
          <CartSummary items={data?.items} total={data?.total} isLoading={isLoading} />
        </div>
      </Section>
    </main>
  );
}

export default CartPage;
