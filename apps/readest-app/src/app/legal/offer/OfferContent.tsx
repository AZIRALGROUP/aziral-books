'use client';

import { useLegalLang } from '../useLegalLang';

const UPDATED = '2026-07-03';

export default function OfferContent() {
  const { lang } = useLegalLang();

  if (lang === 'ru') {
    return (
      <article className='prose prose-gray max-w-none'>
        <h1>Публичная оферта</h1>
        <p className='text-sm text-gray-500'>Последнее обновление: {UPDATED}</p>

        <p>
          Настоящий документ является публичной офертой Индивидуального предпринимателя ИП AZIRAL
          (далее — &laquo;<strong>Исполнитель</strong>&raquo;) в адрес любого физического лица,
          намеревающегося приобрести платную подписку в сервисе Aziral Books (
          <a href='https://books.aziral.com'>books.aziral.com</a>, далее — &laquo;
          <strong>Сервис</strong>&raquo;), и содержит все существенные условия оказания услуг.
        </p>

        <h2>1. Термины</h2>
        <ul>
          <li>
            <strong>Оферта</strong> — настоящий документ, размещённый по адресу{' '}
            <a href='/legal/offer'>books.aziral.com/legal/offer</a>.
          </li>
          <li>
            <strong>Акцепт</strong> — полное и безоговорочное принятие условий Оферты, совершаемое
            путём оплаты Подписки.
          </li>
          <li>
            <strong>Заказчик</strong> — физическое лицо, совершившее Акцепт.
          </li>
          <li>
            <strong>Подписка</strong> — платная услуга доступа к расширенным функциям Сервиса (объём
            хранилища, синхронизация и др.), состав которой указан на странице оформления заказа.
          </li>
        </ul>

        <h2>2. Предмет оферты</h2>
        <p>
          Исполнитель обязуется предоставить Заказчику доступ к оплаченным функциям Сервиса на
          условиях настоящей Оферты, а Заказчик обязуется оплатить Подписку в порядке и на условиях,
          указанных в разделе 5.
        </p>

        <h2>3. Порядок акцепта</h2>
        <p>
          Оферта считается акцептованной с момента успешной оплаты Подписки через платёжную форму
          Сервиса. Акцепт означает, что Заказчик ознакомился и согласен с условиями настоящей
          Оферты, <a href='/legal/terms'>Условий использования</a> и{' '}
          <a href='/legal/privacy'>Политики конфиденциальности</a>.
        </p>

        <h2>4. Права и обязанности сторон</h2>
        <p>
          <strong>Исполнитель обязуется:</strong> предоставить доступ к оплаченным функциям Сервиса
          в течение оплаченного периода; уведомлять об изменении условий Оферты через страницу{' '}
          <a href='/legal/offer'>books.aziral.com/legal/offer</a>.
        </p>
        <p>
          <strong>Заказчик обязуется:</strong> оплачивать Подписку способом, доступным на странице
          оформления заказа; не передавать доступ к своей учётной записи третьим лицам.
        </p>

        <h2>5. Стоимость и порядок оплаты</h2>
        <p>
          Стоимость Подписки, периодичность оплаты (в тенге, ₸) и способы оплаты указываются на
          странице оформления заказа непосредственно перед оплатой. Оплата производится банковской
          картой через платёжного оператора, привлечённого Исполнителем. Подписка автоматически
          продлевается на очередной период до момента отмены Заказчиком. Заказчик может отменить
          автопродление в любой момент в настройках учётной записи; доступ к оплаченным функциям
          сохраняется до конца текущего оплаченного периода.
        </p>

        <h2>6. Возврат средств</h2>
        <p>
          Заказчик вправе обратиться с требованием о возврате средств за текущий оплаченный период в
          течение 14 дней с момента списания, написав на{' '}
          <a href='mailto:hello@aziral.com'>hello@aziral.com</a>. Возврат за уже истёкшие периоды не
          производится.
        </p>

        <h2>7. Ответственность сторон</h2>
        <p>
          Стороны несут ответственность в соответствии с законодательством Республики Казахстан.
          Исполнитель не несёт ответственности за невозможность оказания услуги по причинам, не
          зависящим от Исполнителя (сбои на стороне платёжного оператора, действия третьих лиц,
          обстоятельства непреодолимой силы).
        </p>

        <h2>8. Срок действия и изменение условий</h2>
        <p>
          Оферта действует бессрочно с момента размещения и может быть изменена Исполнителем в
          одностороннем порядке. Действующая редакция всегда доступна по адресу{' '}
          <a href='/legal/offer'>books.aziral.com/legal/offer</a>. К уже совершённому Акцепту
          применяется редакция, действовавшая на момент оплаты.
        </p>

        <h2>9. Применимое право</h2>
        <p>
          Настоящая Оферта регулируется законодательством Республики Казахстан. Споры
          рассматриваются в судах города Астаны.
        </p>

        <h2>10. Реквизиты Исполнителя</h2>
        <p>
          ИП AZIRAL
          <br />
          БИН/ИИН: 040607550701
          <br />
          Адрес регистрации: г. Астана, Республика Казахстан
          <br />
          Email: <a href='mailto:hello@aziral.com'>hello@aziral.com</a>
        </p>
      </article>
    );
  }

  return (
    <article className='prose prose-gray max-w-none'>
      <h1>Public Offer</h1>
      <p className='text-sm text-gray-500'>Last updated: {UPDATED}</p>

      <p>
        This document is the public offer (&ldquo;<strong>Offer</strong>&rdquo;) of Individual
        Entrepreneur IE AZIRAL (&ldquo;<strong>Provider</strong>&rdquo;) addressed to any individual
        intending to purchase a paid subscription to Aziral Books (
        <a href='https://books.aziral.com'>books.aziral.com</a>, the &ldquo;<strong>Service</strong>
        &rdquo;), and sets out the material terms of the service. Under the laws of the Republic of
        Kazakhstan, the Russian-language version of this Offer, available at{' '}
        <a href='/legal/offer'>books.aziral.com/legal/offer</a>, is the legally binding text; this
        English version is provided for convenience only.
      </p>

      <h2>1. Definitions</h2>
      <ul>
        <li>
          <strong>Offer</strong> — this document, published at{' '}
          <a href='/legal/offer'>books.aziral.com/legal/offer</a>.
        </li>
        <li>
          <strong>Acceptance</strong> — full and unconditional acceptance of the Offer, made by
          paying for a Subscription.
        </li>
        <li>
          <strong>Customer</strong> — the individual who completes Acceptance.
        </li>
        <li>
          <strong>Subscription</strong> — the paid service granting access to extended Service
          features (storage, sync, and similar), as described on the checkout page.
        </li>
      </ul>

      <h2>2. Subject of the Offer</h2>
      <p>
        The Provider agrees to grant the Customer access to the paid Service features under the
        terms of this Offer, and the Customer agrees to pay for the Subscription as set out in
        Section 5.
      </p>

      <h2>3. Acceptance</h2>
      <p>
        This Offer is deemed accepted upon successful payment for a Subscription through the
        Service&rsquo;s checkout form. Acceptance means the Customer has read and agrees to this
        Offer, the <a href='/legal/terms'>Terms of Service</a>, and the{' '}
        <a href='/legal/privacy'>Privacy Notice</a>.
      </p>

      <h2>4. Rights and obligations</h2>
      <p>
        <strong>The Provider agrees to:</strong> grant access to the paid Service features for the
        paid period; publish any changes to this Offer at{' '}
        <a href='/legal/offer'>books.aziral.com/legal/offer</a>.
      </p>
      <p>
        <strong>The Customer agrees to:</strong> pay for the Subscription using a method available
        at checkout; not share their account with third parties.
      </p>

      <h2>5. Pricing and payment</h2>
      <p>
        Subscription pricing (in Kazakhstani tenge, ₸), billing interval, and available payment
        methods are shown on the checkout page immediately before payment. Payment is made by bank
        card through a payment processor engaged by the Provider. Subscriptions auto-renew until
        cancelled. The Customer can cancel auto-renewal at any time in account settings; access
        continues until the end of the current paid period.
      </p>

      <h2>6. Refunds</h2>
      <p>
        The Customer may request a refund for the current paid period within 14 days of the charge
        by emailing <a href='mailto:hello@aziral.com'>hello@aziral.com</a>. Refunds are not issued
        for periods that have already elapsed.
      </p>

      <h2>7. Liability</h2>
      <p>
        Each party is liable under the laws of the Republic of Kazakhstan. The Provider is not
        liable for failure to render the service due to circumstances beyond its control (payment
        processor outages, third-party actions, force majeure).
      </p>

      <h2>8. Term and changes</h2>
      <p>
        This Offer is effective indefinitely from publication and may be amended by the Provider at
        any time. The current version is always available at{' '}
        <a href='/legal/offer'>books.aziral.com/legal/offer</a>. The version in effect at the time
        of payment governs that Acceptance.
      </p>

      <h2>9. Governing law</h2>
      <p>
        This Offer is governed by the laws of the Republic of Kazakhstan. Disputes are heard in the
        courts of Astana.
      </p>

      <h2>10. Provider details</h2>
      <p>
        Individual Entrepreneur AZIRAL
        <br />
        BIN/IIN: 040607550701
        <br />
        Registered address: Astana, Republic of Kazakhstan
        <br />
        Email: <a href='mailto:hello@aziral.com'>hello@aziral.com</a>
      </p>
    </article>
  );
}
