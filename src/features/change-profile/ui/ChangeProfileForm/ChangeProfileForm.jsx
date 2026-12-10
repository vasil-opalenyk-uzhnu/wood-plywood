import { useTranslation } from 'react-i18next';
import clsx from 'clsx';
import styles from './ChangeProfileForm.module.scss';

import { useChangeProfileForm } from './useChangeProfileForm/useChangeProfileForm.js';

import { Input } from '@/shared/ui/Input';
import { Button } from '@/shared/ui/Button';
import { useFieldError } from '@/shared/lib/i18n';

function ChangeProfileForm() {
  const { t } = useTranslation(['profile', 'common']);
  const fieldError = useFieldError();
  const { isChanging, isPending, errors, register, setIsChanging, reset, handleSubmit } =
    useChangeProfileForm();

  return (
    <form className={clsx(styles.root, 'block')} onSubmit={handleSubmit}>
      <h3>{t('form.title')}</h3>
      <p>{t('form.description')}</p>
      <Input
        label={t('common:labels.firstName')}
        required
        readOnly={!isChanging}
        placeholder={t('common:yourFirstName')}
        {...register('firstName')}
        error={fieldError(errors.firstName)}
      />
      <Input
        label={t('common:labels.lastName')}
        required
        readOnly={!isChanging}
        placeholder={t('common:yourLastName')}
        {...register('lastName')}
        error={fieldError(errors.lastName)}
      />
      {isChanging ? (
        <div>
          <Button type="submit" size="small" loading={isPending}>
            {t('form.save')}
          </Button>
          <Button
            onClick={() => {
              setIsChanging(false);
              reset();
            }}
            variant="transparent"
            size="small"
          >
            {t('common:actions.cancel')}
          </Button>
        </div>
      ) : (
        <Button
          onClick={() => {
            setIsChanging(true);
          }}
          variant="secondary"
          size="small"
        >
          {t('form.change')}
        </Button>
      )}
    </form>
  );
}

export default ChangeProfileForm;
