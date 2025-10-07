'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';

const AdvertInfoSection = () => {
    const { t, i18n } = useTranslation();

    return (
        <div className="md:border-x-2 md:border-b-0 border-txt-40 h-full p-4">
            <div className="sticky top-32">
                <h2 className="text-xl font-bold text-secondary-foreground">{t('advert.rules')}</h2>
                <ul className="flex flex-col gap-2 pl-2 py-4">
                    {rules.map((rule, index) => (
                        <li key={index} className="text-xs text-muted-foreground tracking-wider list-disc">
                            {rule[i18n.language]}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

const rules: Record<string, string>[] = [

    {
        'az-AZ':
            'Bir ay ərzində eyni nömrədən 2 pulsuz (təkrar olmayan) elan yerləşdirmək olar.Pulsuz elanın müddəti 30 gündür. Elanı başqa bir elanla əvəz etmək qadağandır. Saytda artıq mövcud olan daşınmaz əmlakın təkrarən yerləşdirilməsi yalnız ödənişli əsaslarla mümkündür. Bununla belə, bir istifadəçi eyni daşınmaz əmlak obyektini yalnız bir dəfə yerləşdirə bilər.',
        'en-US':
            'You can place 2 free (non-repeating) ads from the same number per month. It is forbidden to replace the announcement with another. Real estate that already exists on the site can be re-posted only on a paid basis. However, a user can only place the same real estate object once.',
        'ru-RU':
            'Вы можете разместить 2 бесплатное (неповторяющееся) объявление из одного и того же количества в месяц. Запрещается заменять объявление другим объявлением. Недвижимость, уже существующая на сайте, может быть повторно размещена только на платной основе. Однако пользователь может разместить один и тот же объект недвижимости только один раз.',
    },
    {
        'az-AZ': 'Yalnız Premium mənzillər yerləşdirilməsinə icazə verilir.',
        'en-US': 'Only Premium apartments are allowed.',
        'ru-RU': 'Разрешены только апартаменты премиум-класса.',
    },
    {
        'az-AZ':
            'Əgər siz 1 ay ərzində 3 və daha artıq elan yerləşdirmək istəsəniz, hər növbəti elanın qiyməti - 5 AZN olacaq.',
        'en-US':
            'If you want to place 3 or more ads within 1 month, the price of each next ads will be 5 AZN.',
        'ru-RU':
            'Если вы хотите разместить 3 и более объявлений в течение 1 месяца, цена каждого следующего объявления составит 5 маната.',
    },
    {
        'az-AZ': 'Elanlar vaxtından əvvəl silinmir.',
        'en-US': 'Ads are not deleted prematurely.',
        'ru-RU': 'Объявления не удаляются преждевременно.',
    },
    {
        'az-AZ': 'Pulsuz Elan dərc ediləndən 30 gün sonra sistemdən avtomatik olaraq silinir.',
        'en-US': 'The ads is automatically deleted from the system 30 days after publication.',
        'ru-RU': 'Объявление автоматически удаляется из системы через 30 дней после публикации.',
    },
    {
        'az-AZ':
            'DARXX.az saytında istifadə etdiyiniz ödənişli xidmətlər üçün nəzərdə tutulan məbləğ geri qaytarılmır.',
        'en-US':
            'The amount intended for the paid services you use on the DARXX.az website is non-refundable.',
        'ru-RU':
            'Сумма, предназначенная для платных услуг, которыми вы пользуетесь на сайте DARXX.az, возврату не подлежит.',
    },
    {
        'az-AZ':
            'Zəhmət olmasa elanı yerləşdirən zaman əlaqə vasitələrini (telefon nömrəsi, e-mail ünvanını) düzgün qeyd edin.',
        'en-US':
            'Please enter the correct contact details (phone number, e-mail address) when posting the ads.',
        'ru-RU':
            'Пожалуйста, указывайте корректные контактные данные (номер телефона, адрес электронной почты) при размещении объявления.',
    },
    {
        'az-AZ': 'Telefon nömrəsi ilə bağlı heç bir dəyişiklik həyata keçirilmir.',
        'en-US': 'No changes are made to the phone number.',
        'ru-RU': 'Никаких изменений в номере телефона не происходит.',
    },
    {
        'az-AZ': 'Elanınızla bağlı bütün məlumatlar sizin e-mail ünvanınıza göndərilir.',
        'en-US': 'All information about your ads is sent to your e-mail address.',
        'ru-RU': 'Вся информация о вашем объявлении отправляется на ваш адрес электронной почты.',
    },
    {
        'az-AZ':
            'Əmlakın təsvirində məlumatları böyük hərflərlə yazmaq, həmçinin telefon nömrəsi, e-mail ünvanı və şirkət haqqında xidmətləri yazmaq qadağandır.',
        'en-US':
            'In the description of the property, it is forbidden to write the information in capital letters, as well as to write the phone number, e-mail address and services about the company.',
        'ru-RU':
            'В описании объекта запрещено писать информацию заглавными буквами, а также указывать номер телефона, адрес электронной почты и услуги компании.',
    },
    {
        'az-AZ': 'Əmlakın fasad (aydın olmaq şərtilə) və otaq şəkilləri mütləq olmalıdır.',
        'en-US': 'Front view (photoes must be clear) and room photos of the property are a must.',
        'ru-RU':
            'Вид спереди (при условии четкого изображения) и фотографии помещений являются обязательными.',
    },
    {
        'az-AZ':
            'Üzərində DARXX.az saytı da daxil olmaqla digər saytların loqotipləri olan şəkillər qəbul edilməyəcək.',
        'en-US':
            'Pictures with logos of other sites, including the DARXX.az site, will not be accepted.',
        'ru-RU':
            'Изображения с логотипами других сайтов, в том числе сайта DARXX.az, не принимаются.',
    },
    {
        'az-AZ': 'Qiymət tam qeyd edilməlidir.',
        'en-US': 'The price must be quoted in full.',
        'ru-RU': 'Цена должна быть указана полностью.',
    },
    {
        'az-AZ':
            'Torpaq qiymətləri sot olaraq yox ümumi sotun qiyməti formasında qeyd edilməlidir.',
        'en-US': 'Land prices should be recorded in the form of the total price of the lot.',
        'ru-RU': 'Цены на землю следует указывать в виде общей стоимости лота, а не в виде лота.',
    },
    {
        'az-AZ': 'Ünvanı xəritədə dəqiq göstərməyiniz vacibdir.(google map)',
        'en-US':
            'It is important that you show the address exactly on the map (for ex.google map).',
        'ru-RU': 'Точное указание адреса на карте обязательно(Google Map).',
    },
    {
        'az-AZ': 'Fərqli vasitəçi və şirkətlər eyni elanı ödənişli yerləşdirə bilərlər.',
        'en-US': 'Different intermediaries and companies can place the same ads for a fee.',
        'ru-RU':
            'Разные посредники и компании могут размещать одно и то же объявление за определенную плату',
    },
];

export default AdvertInfoSection;



