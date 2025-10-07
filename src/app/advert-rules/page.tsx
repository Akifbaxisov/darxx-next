'use client';

import { useLanguage } from '@/hooks/use-language';
import { LANGUAGE_CODE } from '@/types';
import { useTranslation } from 'react-i18next';
import React from 'react';

export default function AdvertRules() {
  const { t } = useTranslation();
  const { selectedLanguageCode } = useLanguage();

  return (
    <div className="container mx-auto p-6 bg-white rounded-2xl">
      <h1 className="text-3xl font-bold mb-4 text-center text-brend">{t('advert.rules')}</h1>

      {selectedLanguageCode === LANGUAGE_CODE.AZ && <ContentAz />}
      {selectedLanguageCode === LANGUAGE_CODE.RU && <ContentRu />}
      {selectedLanguageCode === LANGUAGE_CODE.EN && <ContentEn />}
    </div>
  );
}

const ContentAz = () => (
  <div className="prose max-w-none">
    <section className="mb-12">
      <div className="space-y-4">
        <p className="text-gray-700">
          Bir ay ərzində eyni nömrədən 2 pulsuz (təkrar olmayan) elan yerləşdirmək olar.
          Pulsuz elanın müddəti 30 gündür. Elanı başqa bir elanla əvəz etmək qadağandır.
          Saytda artıq mövcud olan daşınmaz əmlakın təkrarən yerləşdirilməsi yalnız ödənişli
          əsaslarla mümkündür. Bununla belə, bir istifadəçi eyni daşınmaz əmlak obyektini
          yalnız bir dəfə yerləşdirə bilər.
        </p>
        <p className="text-gray-700">Yalnız Premium mənzillər yerləşdirilməsinə icazə verilir.</p>
        <p className="text-gray-700">
          Əgər siz 1 ay ərzində 3 və daha artıq elan yerləşdirmək istəsəniz, hər növbəti
          elanın qiyməti - 5 AZN olacaq.
        </p>
        <p className="text-gray-700">Elanlar vaxtından əvvəl silinmir.</p>
        <p className="text-gray-700">
          Pulsuz Elan dərc ediləndən 30 gün sonra sistemdən avtomatik olaraq silinir.
        </p>
        <p className="text-gray-700">
          DARXX.az saytında istifadə etdiyiniz ödənişli xidmətlər üçün nəzərdə tutulan məbləğ
          geri qaytarılmır.
        </p>
        <p className="text-gray-700">
          Zəhmət olmasa elanı yerləşdirən zaman əlaqə vasitələrini (telefon nömrəsi, e-mail
          ünvanını) düzgün qeyd edin.
        </p>
        <p className="text-gray-700">Telefon nömrəsi ilə bağlı heç bir dəyişiklik həyata keçirilmir.</p>
        <p className="text-gray-700">
          Elanınızla bağlı bütün məlumatlar sizin e-mail ünvanınıza göndərilir.
        </p>
        <p className="text-gray-700">
          Əmlakın təsvirində məlumatları böyük hərflərlə yazmaq, həmçinin telefon nömrəsi,
          e-mail ünvanı və şirkət haqqında xidmətləri yazmaq qadağandır.
        </p>
        <p className="text-gray-700">Əmlakın fasad (aydın olmaq şərtilə) və otaq şəkilləri mütləq olmalıdır.</p>
        <p className="text-gray-700">
          Üzərində DARXX.az saytı da daxil olmaqla digər saytların loqotipləri olan şəkillər
          qəbul edilməyəcək.
        </p>
        <p className="text-gray-700">Qiymət tam qeyd edilməlidir.</p>
        <p className="text-gray-700">Torpaq qiymətləri sot olaraq yox ümumi sotun qiyməti formasında qeyd edilməlidir.</p>
        <p className="text-gray-700">Ünvanı xəritədə dəqiq göstərməyiniz vacibdir.(Google Map)</p>
        <p className="text-gray-700">Fərqli vasitəçi və şirkətlər eyni elanı ödənişli yerləşdirə bilərlər.</p>
      </div>
    </section>
  </div>
);

const ContentRu = () => (
  <div className="prose max-w-none">
    <section className="mb-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Правила</h2>
      <div className="space-y-4">
        <p className="text-gray-700">
          В течение месяца с одного номера можно разместить 2 бесплатных (неповторяющихся) объявления.
          Срок действия бесплатного объявления — 30 дней. Запрещается заменять одно объявление другим.
          Повторное размещение уже существующей недвижимости на сайте возможно только на платной основе.
          При этом один пользователь может разместить один и тот же объект недвижимости только один раз.
        </p>
        <p className="text-gray-700">Разрешается размещать только премиальные квартиры.</p>
        <p className="text-gray-700">Если вы хотите разместить 3 и более объявлений в течение месяца, стоимость каждого последующего объявления составит 5 AZN.</p>
        <p className="text-gray-700">Объявления не удаляются досрочно.</p>
        <p className="text-gray-700">Бесплатное объявление автоматически удаляется из системы через 30 дней после публикации.</p>
        <p className="text-gray-700">Сумма, предназначенная для платных услуг, предоставляемых на сайте DARXX.az, не подлежит возврату.</p>
        <p className="text-gray-700">Пожалуйста, указывайте контактные данные (номер телефона, адрес электронной почты) правильно при размещении объявления.</p>
        <p className="text-gray-700">Изменения номера телефона не осуществляются.</p>
        <p className="text-gray-700">Вся информация по вашему объявлению будет отправлена на ваш адрес электронной почты.</p>
        <p className="text-gray-700">В описании недвижимости запрещается писать текст заглавными буквами, а также указывать номер телефона, адрес электронной почты и информацию о компании.</p>
        <p className="text-gray-700">Обязательно наличие фотографий фасада (при условии четкости) и комнат недвижимости.</p>
        <p className="text-gray-700">Фотографии с логотипами других сайтов, включая DARXX.az, не принимаются.</p>
        <p className="text-gray-700">Цена должна быть указана полностью.</p>
        <p className="text-gray-700">Цены на земельные участки должны быть указаны не за сотку, а как общая стоимость участка.</p>
        <p className="text-gray-700">Важно точно указать адрес на карте (Google Map).</p>
        <p className="text-gray-700">Разные посредники и компании могут размещать одно и то же объявление на платной основе.</p>
      </div>
    </section>
  </div>
);

const ContentEn = () => (
  <div className="prose max-w-none">
    <section className="mb-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Terms</h2>
      <div className="space-y-4">
        <p className="text-gray-700">You can post 2 free (non-repeated) listings from the same number within a month. The duration of a free listing is 30 days. Replacing one listing with another is prohibited. Reposting already existing real estate on the site is only allowed on a paid basis. However, a user can only post the same real estate property once.</p>
        <p className="text-gray-700">Only Premium apartments are allowed to be listed.</p>
        <p className="text-gray-700">If you want to post 3 or more listings within a month, each additional listing will cost 5 AZN.</p>
        <p className="text-gray-700">Listings cannot be deleted before their expiration.</p>
        <p className="text-gray-700">Free listings will be automatically deleted from the system after 30 days from the date of publication.</p>
        <p className="text-gray-700">Payments made for paid services used on DARXX.az are non-refundable.</p>
        <p className="text-gray-700">Please ensure your contact information (phone number, email address) is correctly entered when posting a listing.</p>
        <p className="text-gray-700">Phone number changes are not allowed.</p>
        <p className="text-gray-700">All information related to your listing will be sent to your email address.</p>
        <p className="text-gray-700">It is prohibited to use all capital letters in the property description or include phone numbers, email addresses, or company services.</p>
        <p className="text-gray-700">Clear facade and room photos of the property are mandatory.</p>
        <p className="text-gray-700">Photos with logos of other websites, including DARXX.az, will not be accepted.</p>
        <p className="text-gray-700">The price must be stated in full.</p>
        <p className="text-gray-700">Land prices should be specified in total value, not per sot.</p>
        <p className="text-gray-700">It is important to accurately mark the address on the map (Google Maps).</p>
        <p className="text-gray-700">Different agents and companies can post the same listing on a paid basis.</p>
      </div>
    </section>
  </div>
);
