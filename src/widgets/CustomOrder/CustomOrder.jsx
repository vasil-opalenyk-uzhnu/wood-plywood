import { useTranslation } from 'react-i18next';

import clsx from 'clsx';
import styles from './CustomOrder.module.scss';
import customOrderImage from '/images/custom-order.jpg';

import { Section } from '@/shared/ui/Section';

import { Input } from '@/shared/ui/Input';
import { Textarea } from '@/shared/ui/Textarea';
import { Button } from '@/shared/ui/Button';

function CustomOrder() {
  const { t } = useTranslation(['home', 'common']);
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log('Send your order');
  };

  return (
    <Section id="own" order="reverse" title={t('order.title')} description={t('order.description')}>
      <div className={styles.container}>
        <div className={styles.image}>
          <img src={customOrderImage} alt="" width={536} height={560} loading="lazy" />
        </div>
        <form onSubmit={handleSubmit} className={clsx(styles.form, 'block')}>
          <h3>{t('order.form.title')}</h3>
          <Input
            placeholder={t('common:placeholders.firstName')}
            label={t('common:yourFirstName')}
            required
            autoComplete="name"
          />
          <Input
            placeholder={t('common:placeholders.lastName')}
            label={t('common:yourLastName')}
            required
            autoComplete="name"
          />
          <Input
            placeholder={t('common:placeholders.email')}
            label={t('common:labels.email')}
            required
            autoComplete="email"
          />
          <Textarea
            placeholder={t('order.form.description.placeholder')}
            label={t('order.form.description.label')}
            required
            hint={t('order.form.description.hint')}
          />
          <Button type="submit" loadingText={t('order.form.button.loading')}>
            {t('order.form.button.text')}
          </Button>
        </form>
      </div>
    </Section>
  );
}

export default CustomOrder;
