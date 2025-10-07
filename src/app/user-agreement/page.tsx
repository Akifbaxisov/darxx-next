'use client';

import { useLanguage } from '@/hooks/use-language';
import { useTranslation } from 'react-i18next';
import { LANGUAGE_CODE } from '@/types';
import { RenderIf } from '@/components/common/render-if';
import Link from 'next/link';

export default function UserAgreementPage() {
    const { t } = useTranslation();
    const { selectedLanguageCode } = useLanguage();

    return (
        <div className="container mx-auto p-6 bg-white rounded-2xl">
            <h1 className="text-3xl font-bold mb-4 text-center text-brend">
                {t('general.user-agreement')}
            </h1>

            <RenderIf condition={selectedLanguageCode === LANGUAGE_CODE.AZ}>
                <ContentAz />
            </RenderIf>
            <RenderIf condition={selectedLanguageCode === LANGUAGE_CODE.RU}>
                <ContentRu />
            </RenderIf>
            <RenderIf condition={selectedLanguageCode === LANGUAGE_CODE.EN}>
                <ContentEn />
            </RenderIf>
        </div>
    );
}


const ContentAz = () => {
    return (
        <div className="prose max-w-none">
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">1. Ümumi şərtlər</h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        1.1. Həmin Razılaşma https://darxx.az Servisin İstifadəçiləri tərəfindən
                        istifadə şərtlərini müəyyən edir.
                    </p>
                    <p className="text-gray-700">
                        1.2. Həmin İstifadəçi Razılaşmanın məqsədləri üçün aşağıda göstərilən
                        terminlər və təyinlər aşağıdakı mənada tətbiq olunur:
                    </p>
                    <div className="pl-6 space-y-4">
                        <p className="text-gray-700">
                            1.2.1. Servis — İnternet şəbəkəsində https://darxx.az ünvanında
                            yerləşdirilmiş İnternet-resursu müxtəlif əməliyyat sistemləri əsasında
                            sayta əlavələr və başqa xidmətlər, həmçinin proqram təminatıdır, saytın,
                            əlavələrin və başqa xidmətlərin dizaynı (qrafiki tərtibatı), məlumat
                            bazası, xidmətlərin istənilən bölməsi (yarımbölmələri), həmçinin
                            xidmətlərdə Administrasiya və İstifadəçilər tərəfindən yerləşdirilmiş
                            informasiyadır.
                        </p>
                        <p className="text-gray-700">
                            1.2.2. Administrasiya — Servisin inzibatçılığını Azərbaycan
                            Respublikasının qanunvericiliyinə uyğun olaraq yaradılmış və
                            qeydiyyatdan keçmiş "DARXX Group" Şirkəti (VÖEN: 1309299641) həyata
                            keçirir. Servisə dair bütün mülkiyyət hüquqları müstəsna olaraq Şirkətə
                            aiddir.
                        </p>
                        <p className="text-gray-700">
                            1.2.3. İstifadəçi — razılaşma şərtlərini qəbul etmiş və Servis
                            xidmətlərindən istifadə edən istənilən hüquq səlahiyyəti olan şəxsdir.
                        </p>
                        <p className="text-gray-700">
                            1.2.4. Şəxsi kabinet — bu İstifadəçinin mühitinin İstifadəçi tərəfindən
                            müəyyən edilmiş (yerləşdirilmiş) məlumatlar məcmusudur. Hər hansı bir
                            İstifadəçinin yalnız bir Şəxsi kabinetə malik olmaq hüququ var.
                        </p>
                        <p className="text-gray-700">
                            1.2.5. Şəxsi hesab — İstifadəçiyə aid olan və yalnız darxx.az saytı
                            çərçivəsində ödənişlər üçün istifadə oluna biləcək vəsaitlərin qalığının
                            hesabıdır.
                        </p>
                        <p className="text-gray-700">
                            1.2.6. İstifadəçinin şəxsi informasiyası — İstifadəçi haqqında
                            məlumatlardır və ya məlumatlar məcmusudur ki, İstifadəçi özü haqqında,
                            İstifadəçinin şəxsi məlumatları, Servisdən istifadə prosesində
                            Administrasiyaya avtomatik olaraq ötürülən informasiya, o cümlədən
                            IP-ünvan, cookie-dən informasiya, İstifadəçinin brauzeri haqqında və
                            İstifadəçi haqqında başqa informasiyalar daxil olmaqla, qeydiyyat vaxtı
                            sərbəst və ya Servisdən istifadə prosesində təqdim edir.
                        </p>
                        <p className="text-gray-700">
                            1.2.7. İnformasiya — Servisdə İstifadəçi və ya Administrasiya tərəfindən
                            yerləşdirilmiş informasiyadır.
                        </p>
                        <p className="text-gray-700">
                            1.2.8. Spam — alanlar tərəfindən kütləvi, icazə verilməyən və/və ya
                            gözlənməyən reklam, informasiya, təşviqat və ya başqa xarakterli poçt və
                            başqa göndərilmələrdir.
                        </p>
                        <p className="text-gray-700">
                            1.2.9. Xidmət paketi — kommersiya fəaliyyəti ilə məşğul olan
                            istifadəçilər üçün özəl olaraq yaradılmış, ticari cəhətdən sərfəli olan,
                            özündə əlavə servisləri də birləşdirən
                            xidmətlər/bonuslar/endirimlər/elanlar toplusu. Paketi aldıqda İstifadəçi
                            müəyyən üstünlüklər əldə edir.
                        </p>
                        <p className="text-gray-700">
                            Xidmət paketi üçün ödənilmiş məbləğ onun aktivasiyasından sonra geri
                            qaytarılmır.
                        </p>
                        <p className="text-gray-700">
                            1.2.10. Endirim — Elanların irəlilədilməsi üçün tətbiq olunan ödənişli
                            Servislərin DARXX Group tərəfindən faktiki qiymətlərinin azaldılmasıdır.
                        </p>
                        <p className="text-gray-700">
                            1.2.11. Əmlak — bu məhsul, işlər, xidmətlər, maddi-texniki resurslar,
                            mülki və qeyri-mülki hüquqlardır.
                        </p>
                        <p className="text-gray-700">
                            1.2.12. Həmin Razılaşmanın Tərəfləri — Administrasiya və İstifadəçidir.
                        </p>
                    </div>
                    <p className="text-gray-700">
                        1.3. Həmin İstifadəçi Razılaşmasında istifadə olunan və "Terminlər və
                        təyinlər" bəndində əksini tapmayan istənilən terminlər və anlayışlar,
                        İstifadəçi Razılaşmasının mətnindən yaranan mənaya müvafiq olaraq izah
                        ediləcəkdir. İstifadəçi Razılaşmasında istifadə edilən terminin və ya
                        təyinin izah edilməsi barədə istənilən fikir ayrılıqlarının yaranması
                        halında Administrasiya tərəfindən müəyyən edilən izah etmə tətbiq
                        ediləcəkdir.
                    </p>
                    <p className="text-gray-700">
                        1.4. Servis xidmətlərindən və materiallarından istifadə edilmə qüvvədə olan
                        qanunvericiliyin normaları, həmçinin də hazırkı Razılaşma ilə tənzimlənir.
                    </p>
                    <p className="text-gray-700">1.5. Hazırkı Razılaşma ictimai ofertadır.</p>
                    <p className="text-gray-700">
                        1.6. Servis xidmətlərindən istifadə edərək, İstifadəçi hazırkı Razılaşmaya
                        qoşulur və onun Servis xidmətlərindən istifadə üzrə təlimatlarına riayət
                        etmək şərtlərini və öhdəliklərini qəbul edir.
                    </p>
                    <p className="text-gray-700">
                        1.7. Şirkət adından Servisdən istifadə halında belə şirkət hazırkı
                        Razılaşmanı və onun şərtlərini qəbul edir.
                    </p>
                    <p className="text-gray-700">
                        1.8. Administrasiya istənilən vaxt birtərəfli qaydada hazırkı Razılaşmanın
                        şərtlərini dəyişdirmək hüququna malikdir.
                    </p>
                    <p className="text-gray-700">
                        1.9. İstifadəçinin hazırkı Razılaşmanın şərtləri ilə və ya ona daxil edilmiş
                        dəyişikliklərlə razılaşmadığı halda o Servisə girişdən imtina etməli,
                        Servisin xidmətlərindən istifadə etməsini dayandırmalıdır.
                    </p>
                    <p className="text-gray-700">
                        1.10. Bununla Administrasiya İstifadəçilərə Servisin xidmətlərindən istifadə
                        etməklə elanların yerləşdirilməsi və axtarışı üzrə xidmətləri təklif edir.
                    </p>
                    <p className="text-gray-700">
                        1.11. Ayrı xidmətlərin verilməsi xüsusi qaydalarla və/və ya razılaşmalarla
                        tənzimlənə bilər.
                    </p>
                    <p className="text-gray-700">
                        1.12. İstifadəçi o haqda müddəanı qəbul edir ki, Servisin bütün materialları
                        və xidmətləri və ya onların istənilən hissəsi reklamla müşayiət oluna bilər.
                        İstifadəçi onunla razıdır ki, Administrasiya hər hansı məsuliyyəti daşımır
                        və belə reklamla əlaqədar hər hansı öhdəlikləri yoxdur. Saytın
                        administrasiyası istifadəçilərin elanlarının qalereyasında reklam bannerləri
                        yerləşdirmək hüququnu özündə saxlayır.
                    </p>
                    <p className="text-gray-700">
                        1.13. Servisdə qeydiyyat könüllüdür. Servisdə qeydiyyat halında İstifadəçi
                        Servisin əlavə xidmətlərinə daxil olur. Administrasiya İstifadəçidən onun
                        qeydiyyat vaxtı göstərdiyi məlumatların təsdiqlənməsini və təsdiqləyici
                        sənədləri istənilən vaxt tələb etmək hüququnu öz ayağında saxlayır.
                    </p>
                    <p className="text-gray-700">
                        1.14. İstifadəçi öz parolunu gizli saxlamağı öhdəsinə götürür. İstifadəçi öz
                        elektron ünvanından və paroldan istifadə ilə hərəkətlərə, həmçinin də
                        İstifadəçinin Şəxsi hesabında yerinə yetirilən hərəkətlərə görə məsuliyyət
                        daşıyır. İstifadəçi Servis xidmətlərindən yalnız öz şəxsi elektron ünvandan
                        və paroldan istifadə ilə istifadə etmək hüququna malikdir. Əgər İstifadəçidə
                        onun Şəxsi hesabına icazəsiz daxil olma haqqında şübhələnməyə əsaslar varsa,
                        İstifadəçi öz parolunu sərbəst dəyişməyi öhdəsinə götürür.
                    </p>
                    <p className="text-gray-700">
                        1.15. Administrasiya İstifadəçilər tərəfindən qeydiyyat və/və ya
                        avtorizasiya zamanı verilən informasiyanın düzgünlüyünün yoxlanması üçün
                        xüsusi texniki qərarlardan istifadə etməkdə haqlıdır.
                    </p>
                    <p className="text-gray-700">
                        1.16. Administrasiya zəmanət verə bilməz ki, İstifadəçi həqiqətən təqdim
                        edildiyi kimidir, Servisdə qeydiyyat zamanı İstifadəçi tərəfindən verilmiş
                        informasiya isə doğrudur.
                    </p>
                    <p className="text-gray-700">
                        1.17. İstifadəçiyə bunun üçün Servisdə mümkün olan bütün alətlərdən istifadə
                        edərək mümkün kontragentlərlə ünsiyyət saxlamağa tövsiyə edilir.
                    </p>
                    <p className="text-gray-700">
                        1.18. Administrasiya öz şəxsi mülahizəsi üzrə İstifadəçinin hazırkı
                        Razılaşmanın şərtlərini pozan xidmətlərinə girişi dayandırmaq hüququnu öz
                        ayağında saxlayır.
                    </p>
                    <p className="text-gray-700">
                        1.19. İstifadəçi tərəfindən başqa şəxslərin hüquqlarının və ya qüvvədə olan
                        qanunvericiliyin pozması halında, həmçinin başqa səbəblərdən öz istədiyi
                        kimi, Servis İstifadəçinin girişini məhdudlaşdırmaq və ya dayandırmaq
                        hüququna malikdir.
                    </p>
                    <p className="text-gray-700">
                        1.20. İstifadəçi, hansının ki, xidmətlərə girişi dayandırılmışdır, və ya
                        hansının ki, məlumatları etibarsızdır, Administrasiyanın xüsusi icazəsi
                        olmadan təkrar olaraq qeydiyyatdan keçmək hüququna malik deyildir. Belə
                        İstifadəçi həmçinin Servisə və onun xidmətlərinə giriş üçün başqa
                        İstifadəçinin qeydiyyat məlumatlarından istifadə etmək hüquqlarına malik
                        deyildir.
                    </p>
                </div>
            </section>

            {/* Section 2 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    2. Servisdən istifadə. Elanların yerləşdirilməsi
                </h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        2.1. Administrasiya xüsusi formanın doldurandan sonra bütün qeydiyyatdan
                        keçmiş və qeydiyyatdan keçməmiş İstifadəçilərə Servisdə elanları
                        yerləşdirmək hüququnu verir.
                    </p>
                    <p className="text-gray-700">
                        2.2. İstifadəçi qanunvericilik və ya beynəlxalq hüququn normaları pozulması
                        kimi baxıla bilən hərəkətləri, o cümlədən intellektual mülkiyyət, müəlliflər
                        və/və ya yanaşı hüquqlar sahəsində, həmçinin Servisin normal işinin
                        pozulmasına gətirib çıxaran və ya gətirib çıxara biləcək istənilən
                        hərəkətləri, təşəbbüs etməməyə razılaşır.
                    </p>
                    <p className="text-gray-700">
                        2.3. Əmlaklar barəsində bütün sazişlər İstifadəçilər arasında birbaşa
                        bağlanılır. Servis Servisin vasitəsi ilə İstifadəçilər tərəfindən həyata
                        keçirilən sazişlərin iştirakçı və ya vasitəçisi deyildir. Administrasiya
                        belə sazişlərə nəzarət etmir və onlara görə məsuliyyət daşımır.
                    </p>
                    <p className="text-gray-700">
                        2.4. İstifadəçinin Servisdəki şərhləri və başqa qeydləri qanunvericiliyin
                        tələbləri və əxlaqın hamı tərəfindən qəbul edilmiş normaları ilə münaqişəyə
                        girməməlidir.
                    </p>
                    <p className="text-gray-700">
                        2.5. İstifadəçi o haqda xəbərdarlıq edilmişdir ki, Administrasiya onun
                        tərəfindən xarici resurslara girişə və istifadəyə görə məsuliyyət daşımır,
                        hansılara ki, dair istinadlar Servisdə ola bilər. Administrasiya elanların
                        məzmununa, başqa resurslara istinadlar və elanların təsvirində göstərilmiş
                        başqa informasiyaya görə məsuliyyət daşımır.
                    </p>
                    <p className="text-gray-700">
                        2.6. İstifadəçi tərəfindən verilmiş elanları, məlumatları və informasiyanı
                        dərc etmək hüququnun Administrasiya tərəfindən alınması məqsədi ilə
                        İstifadəçi Administrasiyaya hər yerdə qüvvədə olan, müddətsiz, qaytarılmaz,
                        qeyri-müstəsna istifadə, yayılma, nəşr, yığım, işlənmə, nümayiş, surət
                        çıxarma, təkrarlama hüququnu, məlumatların, təsvirlərin, şəkillərin, video
                        və audio materialların, məlumat bazalarının, nəşrlərin, müəllif hüquqlarının
                        və intellektual mülkiyyət hüquqlarının, həmçinin İstifadəçi tərəfindən bütün
                        məlum olan və ya məlum olmayan informasiya daşıyıcılarında istənilən başqa
                        informasiyanın yenidən hasili hüququnu verir. Yuxarı sadalanmış hüquqlar
                        Administrasiyaya pulsuz verilir. İstifadəçi Servisin bütün İstifadəçilərinə
                        özünün tərəfindən yerləşdirilmiş informasiyaya girişə hüquq verir. Əlavə
                        olaraq İstifadəçi Servisdə onun tərəfindən yerləşdirilmiş materiallara
                        istənilən intellektual mülkiyyət hüquqlarına malikdir.
                    </p>
                    <p className="text-gray-700">
                        2.7. İstifadəçi tərəfindən istənilən informasiyanın və məlumatların
                        verilməsi ilə əlaqədar olaraq üçüncü şəxslərin hüquqlarının pozulmasına görə
                        Servis məsuliyyət daşımır.
                    </p>
                    <p className="text-gray-700">
                        2.8. Servisin istifadəçisi Servisin təlimatlarına uyğun olaraq elanları
                        yerləşdirməyi ,Əmlak və onun satılması şərtləri haqqında etibarlı və tam
                        informasiyanı verməyi öhdəsinə götürür. İstifadəçi elanda göstərilmiş Əmlak
                        haqqında informasiyanı yoxlamalı və səhv yaxud natamam məlumatlar aşkar
                        edildikdə, elandakı lazımlı məlumatları düzəltməli və ya tamamlamalıdır.
                    </p>
                    <p className="text-gray-700">
                        2.9. Əmlak ilə elanı yerləşdirərək, İstifadəçi təsdiq edir ki, o elanda
                        göstərilmiş Mülk barəsində hər hansi bir hüququna malikdir.
                    </p>
                    <p className="text-gray-700">
                        2.10. İstifadəçi təsdiq edir ki, Servisdə elanlarda informasiyanın və
                        məlumatların yerləşdirilməsinə, bütün lazımlı hüquqlara, lisenziyalara,
                        icazələrə malikdir, bütün patentlər, ticarət markaları, ticarət sirləri,
                        intellektual mülkiyyət hüquqları daxil olmaqla, və ya uyğun olan yazılı
                        razılığa, lisenziyaya və ya üçüncü şəxslərin onların adlarından,
                        təsvirlərdən və ya başqa obyektlərdən istifadə üçün icazəsinə malikdir.
                    </p>
                    <p className="text-gray-700">
                        2.11. Servis İstifadəçidən yerləşdirilmiş Əmlak haqqında əlavə məlumatı
                        və/və ya İstifadəçi tərəfindən verilmiş məlumatları təsdiqləyən sənədləşməni
                        tələb etmək hüququna malikdir. Servis belə sənədləşmənin və ya
                        informasiyanın verilməsinə qədər nəşri saxlamaq hüququna malikdir.
                    </p>
                    <p className="text-gray-700">
                        2.12. İstifadəçi Servisdə ona aid olan istənilən Əmlakları, bunun üçün
                        xüsusi icazələr tələb olunmur, həmçinin istifadənin qüvvədə olan qaydalarına
                        riayət etmə şərti ilə, satmaq hüququna malikdir.
                    </p>
                    <p className="text-gray-700">
                        2.13. Xidmətlərin yüksək keyfiyyətini dəstəkləmək üçün, Servis Servisdə
                        İstifadəçinin aktiv elanlarının miqdarını məhdudlaşdırmaq, həmçinin Servisdə
                        İstifadəçinin hərəkətlərini məhdudlaşdırmaq hüququnu öz ayağında saxlayır.
                    </p>
                    <p className="text-gray-700">
                        2.14. Elanda Əmlakın İstifadəçi tərəfindən göstərilmiş təsviri bu Əmlakın
                        satışı şərtlərini təşkil edir.
                    </p>
                    <p className="text-gray-700">
                        2.15. Xidmətin elanda göstərilmiş göstərilməsi şərtləri və ya satış şərtləri
                        və Əmlakın təsviri, həmçinin elanın başqa şərtləri, həm elanın
                        yerləşdirilməsi vaxtı, həm də gələcəkdə qüvvədə olan qanunvericiliyə və
                        hazırkı Razılaşmaya zidd olmamalıdır. Əgər elanın hər hansı şərti belə olur
                        və ya etiraf edilir, hansı ki, qüvvədə olan qanunvericiliyə və ya hazırkı
                        Razılaşmaya dəyişikliklərin daxil etməsi nəticəsində qanunvericiliyə və/və
                        ya hazırkı Razılaşmaya uyğun deyil, belə şərtlər və ya belə elan İstifadəçi
                        tərəfindən elə tamamlanmalı və ya dəyişdirilməlidir ki, istənilən
                        uyğunsuzluqlar aradan qaldırılsın. Uyğun olan dəyişikliklərin daxil
                        etməsinin qeyri-mümkünlüyü halında belə elan İstifadəçi tərəfindən
                        silinməlidir. Hazırkı bənddə göstərilmiş hadisələrin yaranması vaxtı
                        Administrasiya belə elanların redaktəsi və ya silinməsi üzrə hərəkətləri
                        İstifadəçinin ilkin xəbərdarlığı olmadan həyata keçirmək hüququnu öz
                        ayağında saxlayır.
                    </p>
                    <p className="text-gray-700">
                        2.16. Servisdə o elanlar qadağan edilmişdir ki, nəşri qüvvədə olan
                        qanunvericiliyi pozur, əxlaqın hamı tərəfindən qəbul edilmiş normalarına
                        ziddir, təhqiredicidir və ya yersizdir, həmçinin də üçüncü şəxslərin
                        hüquqlarını pozur. İstifadəçi əmin olmalıdır ki, təklif qüvvədə olan
                        qanunvericilik və hazırkı Razılaşmanın şərtlərini pozmur.
                    </p>
                    <p className="text-gray-700">
                        2.17. Pullu xidmətlərdən istifadə zəmanət vermir ki, elan hazırkı
                        Razılaşmanın pozulması zamanı Administrasiya tərəfindən bloklanmayacaqdır.
                        Elanların yerləşdirilməsi qaydalarının pozulması halında ödənmiş xidmətlərə
                        görə pul vasitələri qaytarılmır.
                    </p>
                    <p className="text-gray-700">
                        2.18. Elanda özündə satış, istifadə haqqında təklifləri və ya mallar və
                        xidmətlər haqqında başqa informasiyanı saxlayan internet-saytların
                        səhifələrinə istinadları qoymaq qadağandır.
                    </p>
                    <p className="text-gray-700">
                        2.19. İstifadəçi verilən xidmətləri dəstəkləməməyi və haqqında informasiyanı
                        yaymamağı öhdəsinə götürür:
                    </p>
                    <div className="pl-6 space-y-2">
                        <p className="text-gray-700">
                            2.19.1. Başqa ticarət meydançaları, internet-hərracları və ya internet
                            mağazaları tərəfindən;
                        </p>
                        <p className="text-gray-700">
                            2.19.2. Servisdə həmin və ya daha az ödənişlə təqdim edilmiş malları və
                            xidmətləri təklif edən başqa xidmətlər tərəfindən;
                        </p>
                        <p className="text-gray-700">
                            2.19.3. Servisdə satışa qadağan edilmiş malları və xidmətləri təklif
                            edən başqa xidmətlər tərəfindən.
                        </p>
                    </div>
                    <p className="text-gray-700">
                        2.20. İstifadəçi Administrasiyanın yazı icazəsi olmadan Servisə girişin
                        alınması üçün avtomatik proqramlardan istifadə etməməyi öhdəsinə götürür.
                        Elanları yerləşdirməyə icazə verən kompüter proqramlarından istifadə
                        elanların yerləşdirilməsinin adi sırasını keçərək, Administrasiyanın yazılı
                        icazəsi olmadığı halda, qadağandır.
                    </p>
                    <p className="text-gray-700">
                        2.21. Bundan başqa, İstifadəçi öhdəsinə götürür:
                    </p>
                    <div className="pl-6 space-y-2">
                        <p className="text-gray-700">
                            2.21.1. Servisin infrastrukturunu böyük yüklənməyə gətirib çıxara bilən
                            heç bir hərəkətə təşəbbüs etməməyi;
                        </p>
                        <p className="text-gray-700">
                            2.21.2. Administrasiyanın ilkin yazılı icazəsi olmadan Servisdə olanı
                            istənilən informasiyanı köçürməməyi, təkrar etməməyi, dəyişdirməməyi,
                            yaymamağı və ictimaiyyətə təqdim etməməyi;
                        </p>
                        <p className="text-gray-700">
                            2.21.3. Servisə girişə mane olmaq və ya məhdudlaşdırmaq məqsədi ilə
                            Servisin işinə mane olmamağı, həmçinin avtomatik sistemlərin və ya
                            proseslərin hərəkətinə mane olmamağı;
                        </p>
                    </div>
                    <p className="text-gray-700">
                        2.22. İstifadəçi tərəfindən verilmiş məlumatlar və onun Servisdə hərəkətləri
                        olmamalıdır:
                    </p>
                    <div className="pl-6  space-y-2">
                        <p className="text-gray-700">
                            2.22.1. yanlışlıq, qeyri-dəqiqlik və ya aldatma;
                        </p>
                        <p className="text-gray-700">
                            2.22.2. dələduzluğa, aldatmağa və ya etimaddan sui-istifadəyə imkan
                            yaratma;
                        </p>
                        <p className="text-gray-700">
                            2.22.3. oğurluq və ya saxta əşyalarla sazişlərin bağlanmasına aparma;
                        </p>
                        <p className="text-gray-700">
                            2.22.4. üçüncü şəxsin mülkiyyətini pozmaq və ya onun ticarət sirrinə və
                            ya onun şəxsi həyatına toxunulmazlıq hüququna qəsd etmə;
                        </p>
                        <p className="text-gray-700">
                            2.22.5. özündə kiminsə şərəfini, ləyaqətini və ya işgüzar reputasiyasını
                            təhqir edən məlumatları saxlama;
                        </p>
                        <p className="text-gray-700">
                            2.22.6. özündə kimə qaşı olursa olsun böhtan və ya təhdidləri saxlama;
                        </p>
                        <p className="text-gray-700">
                            2.22.7. cinayətin törədilməsinə çağırma, həmçinin millətlərarası
                            düşmənçiliyi qızışdırma;
                        </p>
                        <p className="text-gray-700">
                            2.22.8. imkan yaratmaq, dəstəkləmək və ya terror və ekstremist
                            fəaliyyətə çağırmaq;
                        </p>
                        <p className="text-gray-700">
                            2.22.9. ədəbsizlik, və ya pornoqrafiya xarakterini daşımaq;
                        </p>
                        <p className="text-gray-700">
                            2.22.10. özündə kompüter viruslarını saxlamaq, həmçinin də başqa
                            kompüter proqramları, xüsusi halda, ziyanın çəkilməsinə, səlahiyyətsiz
                            müdaxiləyə, gizli ələ keçirməyə və ya istənilən sistemin məlumatlarının
                            və ya sistemin özünün, və ya onun hissəsinin, və ya şəxsi informasiyanın
                            və ya başqa məlumatların (Servisin məlumatları daxil olmaqla)
                            mənimsənməsinə yönəldilmiş;
                        </p>
                        <p className="text-gray-700">
                            2.22.11. özündə reklam xarakterli materialları saxlamaq;
                        </p>
                        <p className="text-gray-700">
                            2.22.12. üçüncü şəxslərin intellektual hüquqlarını, vətəndaşın təsvirinə
                            hüququnu və üçüncü şəxslərin başqa hüquqlarını pozmaq;
                        </p>
                        <p className="text-gray-700">
                            2.22.13. qüvvədə olan qanunvericiliyi başqa üsulla pozmaq.
                        </p>
                    </div>
                    <p className="text-gray-700">
                        2.23. İstifadəçiyə Servisdə elanları yerləşdirməyə, Servisdə xidmətlərdən
                        istifadə etməklə sazişləri bağlamaq və ya icra etməyə qadağan edilir ki,
                        Servis və/və ya İstifadəçisi tərəfindən qüvvədə olan qanunvericiliyin
                        pozulmasına gətirib çıxara bilər.
                    </p>
                    <p className="text-gray-700">
                        2.24. Administrasiya Servisdə barəsində elan yerləşdirilmiş Əmlakı, belə
                        Əmlak barəsində elan verilməsi zamanı İstifadəçi tərəfindən göstərilmiş
                        fərqlənən üsulla, reklam etmək hüququna malikdir.
                    </p>
                    <p className="text-gray-700">
                        2.25. Administrasiya istənilən elanın Servisdən asılı və ya müstəqil
                        səbəblərdən nümayiş müddətlərinin yerini dəyişdirmək, dayandırmaq, bitirmək
                        və ya uzatmaq hüququna malikdir.
                    </p>
                    <p className="text-gray-700">
                        2.26. Administrasiya istənilən vaxt istənilən elanın nümayişini, hazırkı
                        Razılaşmada söylənmiş qaydaları pozan səbəblərdən, həmçinin də başqa
                        İstifadəçilərin hüquqlarını pozan və ya qüvvədə olan qanunvericiliyi pozan
                        səbəblərdən, həmçinin başqa səbəblərdən, dayandırmaq hüququna malikdir.
                    </p>
                    <p className="text-gray-700">
                        2.27. Administrasiya elanları redaktə etmək, onları başqa rubrikalara
                        keçirmək, həmçinin İstifadəçilərin elanları ilə istənilən başqa hərəkətləri
                        etmək hüququna malikdir.
                    </p>
                    <p className="text-gray-700">
                        2.28. Administrasiya elanların yerləşdirilməsindən (nəşrindən) imtina etmək
                        hüququna malikdir.
                    </p>
                    <p className="text-gray-700">
                        2.29. Elanın rəsmiləşdirilməsinə dair tələblərlə (Servisdə elanların
                        yerləşdirilməsi qaydaları ilə) bu keçidə daxil olaraq tanış ola bilərsiniz.
                    </p>
                    <p className="text-gray-700">
                        2.30. İstifadəçi qüvvədə olan qanunvericiliyə əsasən elanların məzmununa
                        görə tam və xüsusi məsuliyyəti daşıyır.
                    </p>
                </div>
            </section>

            {/* Section 3 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">3. Pullu xidmətlər</h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        3.1. İstifadəçilər Servisdə pullu xidmətləri sifariş edə bilərlər.
                    </p>
                    <p className="text-gray-700">3.2. Pullu xidmətlərin növləri:</p>
                    <div className="pl-6 space-y-2">
                        <p className="text-gray-700">3.2.1. Axtarışda irəli çək</p>
                        <p className="text-gray-700">3.2.2. VIP</p>
                        <p className="text-gray-700">3.2.3. Premium</p>
                        <p className="text-gray-700">3.2.4. Ödənişli elan</p>
                    </div>
                    <p className="text-gray-700">
                        3.3. Xidmətlərə qiymətlər, həmçinin pullu xidmətlərin sifariş qaydası
                        Servisin müvafiq səhifələrində göstərilmişdir.
                    </p>
                    <p className="text-gray-700">
                        3.4. Servisin xidmətlərini ödəmiş Servis İstifadəçisi vasitələrin
                        qaytarılması xahişi ilə Administrasiyaya müraciət etmək hüququna malikdir.
                        Pul vasitələrinin qaytarılmasında qaytarılma və ya imtina haqqında qərar
                        birtərəfli qayda ilə Administrasiya tərəfindən qəbul edilir.
                    </p>
                    <p className="text-gray-700">
                        3.5. Administrasiya pul vasitələrinin İstifadəçiyə qaytarılmasında imtina
                        etməkdə bu hallarda haqlıdır, əgər:
                    </p>
                    <div className="pl-6 space-y-2">
                        <p className="text-gray-700">
                            3.5.1. İstifadəçi hazırkı Razılaşmanın şərtlərini müntəzəm pozur.
                        </p>
                        <p className="text-gray-700">
                            3.5.2. Əgər xidmət aktivləşdirilmişdir, həmçinin hallarda, əgər elan
                            moderasiyadan sonra silinmişdir.
                        </p>
                        <p className="text-gray-700">
                            3.5.3. İstifadəçi qadağan edilmiş mallar, xidmətlər və təkliflər
                            haqqında elanı yerləşdirmişdir.
                        </p>
                        <p className="text-gray-700">
                            3.5.4. Ödəmə sistemində hər hansı nasazlıqların yaranması halında.
                            Servis İstifadəçilərin vasitəsilə Servis xidmətlərini ödəyən ödəmə
                            sistemlərinin işinə görə məsuliyyət daşımır. Pul vasitələrinin bu halda
                            qaytarılması haqqında məsələ fərdi qaydada həll edilir.
                        </p>
                        <p className="text-gray-700">
                            3.5.5. Digər hallarda Administrasiyanın qərarı üzrə.
                        </p>
                    </div>
                    <p className="text-gray-700">
                        3.6. Pul vəsaitlərin qaytarılma qaydası Administrasiya və İstifadəçi
                        arasında hər konkret hal üçün müəyyən edilir.
                    </p>
                </div>
            </section>

            {/* Section 4 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">4. Bonuslar</h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        4.1. Bonuslar — Darxx.az-dakı Şəxsi hesabda yer alan və yalnız sayt
                        çərçivəsində istifadə üçün nəzərdə tutulmuş vəsaitlər. Bonusların onların
                        pul ekvivalentinə dəyişdirilməsi/əvəzlənməsi və ya üçüncü şəxslərə
                        ötürülməsi mümkün deyil. Ödənişli xidmətlərin satın alınması zamanı 1 bonus
                        = 1/2/3/5 AZN olaraq hesablanır.
                    </p>
                    <p className="text-gray-700">
                        Bonusların aktivlik müddəti onların növündən asılıdır (paket çərçivəsində
                        bonuslar, hədiyyə bonuslar).
                    </p>
                    <p className="text-gray-700">
                        Bonusların miqdarı Şəxsi kabinetdə, Biznes bölməsində əks olunur.
                    </p>
                    <p className="text-gray-700">
                        4.2. Paket çərçivəsində bonuslar — invoys ödənildikdən və ya Şəxsi kabinetdə
                        paket alındıqdan sonra Paketin balansına köçürülür. Paketlər və paket
                        çərçivəsində bonusların silinməsi barədə ətraflı məlumatı Paketlər
                        bölməsində əldə edə bilərsiniz.
                    </p>
                    <p className="text-gray-700">
                        4.3. Hədiyyə bonuslar — Administrasiyanın təşəbbüsü ilə Bonus balansına
                        köçürülürlər. Aktivlik müddətini Administrasiya təyin edir.
                    </p>
                    <p className="text-gray-700">
                        4.4. Əsas balans — Darxx.az-dakı Şəxsi hesabda yer alan və İstifadəçi
                        tərəfindən mümkün üsullardan biri (bank kartı, ödəniş terminalı) vasitəsilə
                        artırıla bilən vəsaitlər.
                    </p>
                    <p className="text-gray-700">4.5. Şəxsi hesabdan silinmə ardıcıllığı:</p>
                    <div className="pl-6 space-y-2">
                        <p className="text-gray-700">
                            - Bonuslar olduğu təqdirdə xidmətlər üzrə ödənişlər ilk növbədə Şəxsi
                            hesabdakı Bonus balansından, bu balanslar bitdikdə isə Əsas balansdakı
                            pul vəsaitlərindən həyata keçirilir.
                        </p>
                        <p className="text-gray-700">
                            - İstifadəçinin Şəxsi hesabında Bonus balansı və Paket balansı olduğu
                            təqdirdə xidmətlər üzrə ödənişlər ilk növbədə Şəxsi hesabdakı Paket
                            balansından, daha sonra isə Bonus balansından həyata keçirilir.
                        </p>
                    </div>
                    <p className="text-gray-700">
                        Aktivlik müddəti başa çatdıqda və ya başqa səbəblərdən silinən, eləcə də
                        qismən istifadə olunmuş bonuslara görə kompensasiya nəzərdə tutulmayıb.
                    </p>
                    <p className="text-gray-700">
                        İstifadəçi Saytdan istifadə etməkdən imtina etdikdə, İstifadəçinin və/və ya
                        Sayt Administrasiyasının təşəbbüsü ilə hər hansısa Servisdən imtina/ləğv
                        hallarında daha öncə İstifadəçiyə təqdim olunmuş bütün Bonuslar Şəxsi
                        hesabdan həmişəlik silinir və bərpa olunmur.
                    </p>
                </div>
            </section>

            {/* Section 5 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">5. Kommunikasiya</h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        5.1. Administrasiya İstifadəçilərə onların tərəfindən göstərilmiş elektron
                        poçt ünvanlarına və ya telefon nömrələrinə elektron məktubları və/və ya qısa
                        xəbərləri (SMS mesajları) göndərmək hüququna malikdir. Servisin mesajları
                        Servisdə dərc edilə bilər.
                    </p>
                    <p className="text-gray-700">
                        5.2. Əlavə olaraq İstifadəçi anlayır, qəbul edir və razılaşır ki, belə
                        məktublarla və mesajlarla, lakin, məhdudlaşdırılmadan: başqa
                        İstifadəçilərdən sazişin bağlanması üzrə təkliflər, təkliflər və başqa
                        informasiya və/və ya reklam xarakterli mesajlar və başqa mesajlar ola bilər.
                        İstifadəçi anlayır, qəbul edir və razılaşır ki, belə mesajlar və/və ya
                        onların ayrı hissələri reklam xarakterinə malik ola bilər, həmçinin də
                        özündə reklam, informasiya və başqa elanları saxlaya bilər.
                    </p>
                    <p className="text-gray-700">
                        5.3. Servisdə dərc edilmiş mesajlar onların dərc edildiyi anından
                        İstifadəçiyə çatdırılmış hesab edilir.
                    </p>
                    <p className="text-gray-700">
                        5.4. Administrasiya başqa İstifadəçilər tərəfindən istifadəyə və/və ya
                        Servisdə mesajların forma üzrə yerləşdirilmiş avtomatlaşdırılmış sistemlərlə
                        (robotlarla) göndərilməsinə görə məsuliyyət daşımır.
                    </p>
                    <p className="text-gray-700">
                        5.5. Administrasiya başqa İstifadəçilər və/və ya robotları tərəfindən
                        Servisin səhifələrində İstifadəçi tərəfindən yerləşdirilmiş telefon
                        nömrələrindən və elektron ünvanlarından istifadəyə görə məsuliyyət daşımır.
                    </p>
                    <p className="text-gray-700">
                        5.6. İstifadəçi təsdiqləyir ki, Administrasiya İstifadəçilərə məktub və
                        mesajları göndərmək məqsədləri üçün elektron poçt ünvanlarını və telefon
                        nömrələrini üçüncü şəxslərə vermək hüququna malikdir.
                    </p>
                    <p className="text-gray-700">
                        5.7. İstifadəçinin Administrasiya və ya Servisin moderatorları ilə yazışması
                        ünvanı Servisdə göstərilən elektron poçt qutusunun köməyi ilə həyata
                        keçirilir.
                    </p>
                    <p className="text-gray-700">
                        5.8. İstifadəçiyə Servisdə moderatorların və Administrasiyanın hərəkətləri
                        haqqında şərhlər, müzakirələr və başqa yazıları qoymaq qadağandır.
                    </p>
                    <p className="text-gray-700">
                        5.9. İstifadəçi müvafiq sorğunu göndərib öz telefon nömrəsinə və ya elektron
                        ünvana mesajların alınmasından istənilən vaxt imtina edə bilər.
                    </p>
                </div>
            </section>

            {/* Section 6 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">6. Proqram təminatı</h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        6.1. Administrasiya saytın yerləşdirildiyi domen adının, saytın özünün,
                        mobil əlavələrin, həmçinin bütün Servis və Servisin bütün proqram
                        təminatının xüsusi sahibkarıdır.
                    </p>
                    <p className="text-gray-700">
                        6.2. Proqram təminatının yükləməsi zamanı Administrasiya İstifadəçiyə
                        proqram təminatından istifadə üçün, onun üçüncü şəxslərə verilməsi hüququ
                        olmadan, şəxsi pulsuz adi lisenziyanı verir.
                    </p>
                    <p className="text-gray-700">
                        6.3. Servisin funksiyalarına əsasən belə lisenziya istisna olaraq
                        İstifadəçiyə Servisin xidmətlərindən istifadə imkanının verilməsi və
                        onlardan xeyirlərin alınması üçün nəzərdə tutulmuşdur.
                    </p>
                    <p className="text-gray-700">
                        6.4. (Servisin) Administrasiyanın (o cümlədən proqram təminatının)
                        intellektual mülkiyyəti obyektlərinin surətini çıxarılması, dəyişdirilməsi,
                        paylaşması, satılması (realizasiya edilməsi), mübadilə edilməsi və ya
                        tamamilə və ya hər hansı hissəsinin icarəyə verilməsi, həmçinin də
                        Administrasiyanın yazılı icazəsi olmadan proqram təminatının mənbə kodunun
                        "sındırılması" və ya alınmasına cəhd edilməsi qadağan edilir.
                    </p>
                </div>
            </section>

            {/* Section 7 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    7. Məsuliyyətin məhdudlaşdırılması
                </h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        7.1. Servisdə İstifadəçi tərəfindən göstərilmiş Bütün informasiya (o
                        cümlədən şəxsi məlumatlar), İstifadəçi tərəfindən onun Əmlakın satılması
                        (realizasiyası) üçün yerləşdirilir.
                    </p>
                    <p className="text-gray-700">
                        7.2. İstifadəçi özü haqqında bu və ya digər informasiyanı ancaq öz
                        maraqlarında, o cümlədən İstifadəçi ilə əlaqənin qurulmasının
                        sadələşdirilməsi və/və ya İstifadəçinin eyniləşdirməsi üçün yerləşdirir.
                    </p>
                    <p className="text-gray-700">
                        7.3. Özü haqqında informasiyanı yerləşdirərək, İstifadəçi anlayır və onunla
                        razılaşır ki, belə informasiya Servisdə açıq girişdə yerləşdirilir, yəni
                        tanış olma üçün istənilən müştəriyə və ya Servisin İstifadəçilərinə
                        mümkündür.
                    </p>
                    <p className="text-gray-700">
                        7.4. İstifadəçi informasiyanın belə yerləşdirilməsi ilə bağlı bütün riskləri
                        anlayır və özünə qəbul edir, o cümlədən, daxil etməklə, amma
                        məhdudlaşdırılmadan: spam - mesajların göndərilməsi üçün siyahılara elektron
                        poçt ünvanının düşməsi riski, elektron poçt ünvanının müxtəlif növ
                        dələduzlara düşməsi riski, telefon nömrəsinin SMS-spamerlərə və/və ya
                        SMS-dələduzlara düşməsi riski və informasiyanın belə yerləşdirməsindən irəli
                        gələn başqa risklər.
                    </p>
                    <p className="text-gray-700">
                        7.5. Servis Əmlak barəsində sazişlərin təşkilatçısı, vasitəçisi, alıcısı və
                        ya satıcısı deyildir.
                    </p>
                    <p className="text-gray-700">
                        7.6. Servis Servisin İstifadəçiləri tərəfindən sazişlərin bağlanmasına və
                        icrasına (həyata keçirilməsinə), sazişlərin bağlanması nəticəsində vurulmuş
                        ziyana, itmiş xeyirlərə, gəlirlərə, maliyyə zərərlərinə və ya vasitəli,
                        faktiki, kənar və ya cərimə zərərlərinə, həmçinin hər hansı şəxsin qanunsuz
                        əməlləri nəticəsində, görə məsuliyyət daşımır.
                    </p>
                    <p className="text-gray-700">
                        7.7. Servisin xidmətlərindən istifadə edib, İstifadəçi onunla öz razılığını
                        təsdiqləyir ki, o Servisdən məsuliyyəti öz üzərinə götürərək istifadə edir,
                        Servisdə yerləşdirilmiş elanların istifadəsi ilə bağlı bütün riskləri
                        daşıyır.
                    </p>
                    <p className="text-gray-700">
                        7.8. Servis İstifadəçilərə realizasiyası (satışı) və/və ya əldə edilməsi
                        qanunla, hazırkı Razılaşma ilə və Servisdən istifadənin başqa qaydaları ilə
                        icazə verilmiş Əmlaklar barəsində elanları yerləşdirmək imkanı verən
                        alətdir.
                    </p>
                    <p className="text-gray-700">
                        7.9. Servis İstifadəçilər tərəfindən yerləşdirilmiş elanları həmişə
                        yoxlamır, nəticədə, keyfiyyət, təhlükəsizlik, qanunilik və əmlakın onun
                        təsvirinə uyğunluğu, həmçinin də satıcının əmlakı satmaq və alıcısının əldə
                        etmək imkanı Xidmətin kontrolundan kənardadır.
                    </p>
                    <p className="text-gray-700">
                        7.10. Servis İstifadəçilər tərəfindən elanlarda yerləşdirilən informasiyanın
                        etibarlılığına nəzarət edə bilmir.
                    </p>
                    <p className="text-gray-700">
                        7.11. Servis, onun Administrasiyası, rəhbərlik və əməkdaşlar, Servisdə
                        yerləşdirilmiş elanların məzmununa, həmçinin onların etibarlılığına görə heç
                        bir məsuliyyət daşımırlar.
                    </p>
                    <p className="text-gray-700">
                        7.12. Administrasiya, onun rəhbərliyi və əməkdaşlar, istənilən xəbərlərin (o
                        cümlədən, İstifadəçilər tərəfindən poçt qutusuna və/və ya mobil telefona
                        alınan), məzmununa görə, həmçinin də İstifadəçilərin əlaqə məlumatlarının
                        başqa istifadəsinə görə, heç bir məsuliyyət daşımırlar.
                    </p>
                    <p className="text-gray-700">
                        7.13. İstifadəçi anlayır ki, Servisdə elanın yerləşdirilməsi faktı onun
                        zəmanəti deyil ki, hər hansı Malın təklifi, satılması və/və ya əldə edilməsi
                        həqiqidir və qanunidir. Sazişin həyata keçirilməsi haqqında qərarı
                        İstifadəçi sərbəst olaraq qəbul edir.
                    </p>
                    <p className="text-gray-700">
                        7.14. Qanunvericiliklə icazə verilmiş dərəcədə, Servisin istənilən iddialar
                        üzrə ümumi məsuliyyəti İstifadəçi tərəfindən Servisin xidmətlərindən
                        istifadəsinə görə və ya (Servisin mülahizəsinə görə) bu xidmətlərin
                        İstifadəçiyə təkrar verilməsi ilə ödənmiş məbləğ ilə məhdudlaşdırılır.
                    </p>
                    <p className="text-gray-700">
                        7.15. İstifadəçi razılaşır ki, İstifadəçinin və başqa İstifadəçilərin və/və
                        ya Servisin müştəriləri arasındakı bütün mübahisələr (o cümlədən sazişlərin
                        həyata keçirilməsi nəticəsində) İstifadəçi Administrasiyanı cəlb etmədən
                        sərbəst həll edir.
                    </p>
                    <p className="text-gray-700">
                        7.16. Administrasiya Servisin xidmətlərinə üçüncü şəxslərin
                        Administrasiyanın razılığı (icazəsi) və ya məlumatı olmadan həyata
                        keçirilmiş istənilən girişinə və/və ya İstifadəçilər haqqında istənilən
                        informasiyaya görə (o cümlədən şəxsi məlumatlar), məsuliyyət daşımır.
                    </p>
                    <p className="text-gray-700">
                        7.17. İstifadəçi onunla razıdır ki, Administrasiya İstifadəçi qarşısında
                        Servisin istənilən məzmunu ilə bağlı və/və ya İstifadəçi tərəfindən həyata
                        keçirilmiş sazişlər nəticəsində istənilən mümkün və ya yaranmış itkilərlə və
                        ya zərərlərlə əlaqədar, müəllif hüquqlarının qeydiyyatı ilə və belə
                        qeydiyyat haqqında məlumatlarla, Servisdə mümkün olan mallarla və ya
                        xidmətlərlə və ya İstifadəçinin Servisdə yerləşdirilmiş informasiyadan
                        istifadə edərək daxil olduğu başqa əlaqələri ilə, məsuliyyət daşımır və
                        birbaşa və ya dolayı öhdəliklərə malik deyildir.
                    </p>
                    <p className="text-gray-700">
                        7.18. Administrasiya Servisə ötürülə bilən və ya Servis vasitəsilə üçüncü
                        şəxslər tərəfindən çatdırıla bilən istənilən proqram nasazlıqları, sınıqlar
                        və başqa texniki və proqram nasazlıqlarına görə, həmçinin səhvlərə, proqram
                        viruslarına, və s. görə məsuliyyət daşımır.
                    </p>
                    <p className="text-gray-700">
                        7.19. İstifadəçi yalnız qüvvədə olan qanunvericiliyə və hazırkı Razılaşmaya
                        uyğun olaraq hərəkət etməyi, həmçinin qanunvericiliyə uyğun olaraq Servisdə
                        və Servisin xidmətlərindən istifadə vaxtı şəxsi hərəkətlərinə və
                        fəaliyyətsizliyinə görə tam məsuliyyət daşımağı öhdəsinə götürür.
                    </p>
                    <p className="text-gray-700">
                        7.20. Servisin İstifadəçisinin başqa İstifadəçisi tərəfindən hüquqlarının
                        pozulduğu halda (intellektual mülkiyyət obyektinin qanunsuz istifadəsi və
                        sair), İstifadəçi, kimin ki hüquqlar pozulmuşdur, müvafiq şikayət ilə
                        Administrasiyaya və ya moderatorlara müraciət edə bilər. Administrasiya
                        şikayətə baxmağı və, onun əsaslı olduğu halda, İstifadəçinin hüquqlarının
                        pozulmasının dayandırılması tədbirlər görməyi öhdəsinə götürür.
                    </p>
                </div>
            </section>

            {/* Section 8 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    8. İstifadə qaydalarının hərəkət müddəti
                </h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        8.1. Hazırkı razılaşma İstifadəçi tərəfindən Servisin xidmətlərindən
                        istifadəsinin başlanğıcı anından qüvvəyə minir, Servisdə İstifadəçinin
                        qeydiyyatı və ya elanın yerləşdirilməsi faktından asılı olmayaraq, və
                        müddətsiz qüvvədədir.
                    </p>
                    <p className="text-gray-700">
                        8.2. İstifadəçi istənilən vaxt özünün Servisin xidmətlərindən istifadə
                        hüququnu dayandırmaq hüququna malikdir. Bundan sonra İstifadəçi yeni
                        Elanları yerləşdirmək hüququna malik deyildir.
                    </p>
                    <p className="text-gray-700">
                        8.3. Servis şəxsi mülahizə üzrə İstifadəçinin girişini dayandırmaq hüququna
                        malikdir. Xidmətlərə girişi dayandırılan və ya məlumatları həqiqi olmayan
                        İstifadəçi Administrasiyanın xüsusi icazəsi olmadan təkrar qeydiyyatdan
                        keçmək hüquqlarına malik deyil, həmçinin belə İstifadəçi Servisə giriş üçün
                        başqa İstifadəçinin qeydiyyat məlumatlarından istifadə etmək hüquqlarına
                        malik deyildir.
                    </p>
                </div>
            </section>

            {/* Section 9 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">9. Digər şərtlər</h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        9.1. Mübahisələrin yarandığı halda hazırkı Razılaşmanın tərəfləri onları
                        danışıqlar yolu ilə həll etməyi öhdəsinə götürürlər. Hazırkı Razılaşmanın və
                        Servis xidmətlərinin verilməsinin icrası zamanı yaranan mübahisələr qüvvədə
                        olan qanunvericiliyə uyğun olaraq həll edilməlidir.
                    </p>
                    <p className="text-gray-700">
                        9.2. Bütün mübahisələrə dair Azərbaycanın qanunvericiliyi tətbiq edilir.
                    </p>
                    <p className="text-gray-700">
                        9.3. Servis birtərəfli qaydada və İstifadəçilərə bildirmədən hazırkı
                        Razılaşmanı dəyişdirmək hüququna malikdir. Razılaşmanın yeni redaksiyası
                        Servisdə dərc edilməsi tarixindən qüvvəyə minir.
                    </p>
                    <p className="text-gray-700">
                        9.4. Razılaşmada heç nə İstifadəçi və Administrasiya arasında agent
                        münasibətlərinin, Yoldaşlığın münasibətlərinin, birgə fəaliyyət üzrə
                        münasibətlər, şəxsi işəgötürmənin münasibətlərinin, və ya Razılaşma ilə
                        birbaşa nəzərdə tutulmamış hər hansı bir başqa münasibətlərin müəyyən
                        edilməsi kimi anlaşıla və izah edilə bilməz.
                    </p>
                    <p className="text-gray-700">
                        9.5. Məhkəmə tərəfindən Razılaşmanın hər hansı müddəasının etibarsız və ya
                        məcburi icraya aid olmayan kimi tanınması Razılaşmanın başqa müddəalarının
                        etibarsız olması ilə nəticələnmir.
                    </p>
                    <p className="text-gray-700">
                        9.6. Razılaşmanın müddəalarının İstifadəçilərindən hər hansı biri tərəfindən
                        pozulması halında Administrasiya tərəfindən fəaliyyətsizlik daha sonra
                        Administrasiyanı öz maraqlarının və hüquqlarının müdafiəsinə uyğun olan
                        hərəkətləri təşəbbüs etmək hüququndan məhrum etmir.
                    </p>
                    <p className="text-gray-700">
                        9.7. Hazırkı Razılaşma ilə nəzərdə tutulmamış bütün başqa şərtlər və
                        şəraitlər, ayrı fərdi qaydada tənzimlənir.
                    </p>
                </div>
            </section>

            {/* Footer */}
            <div className="mt-12 pt-8 border-t border-gray-200">
                <p className="text-gray-700">
                    İstifadəçi təsdiqləyir ki, hazırkı Razılaşmanın bütün bəndləri ilə tanış
                    edilmişdir və onları sözsüz tam həcmdə qəbul edir.
                </p>
                <div className="mt-6">
                    <h3 className="font-semibold text-gray-900">Əlavələr:</h3>
                    {/* <Link to={paths.userAggrementExtra} className="mt-2 text-blue-600">
                        1. https://darxx.az İstifadəçi Razılaşmasına dair Əlavə № 1
                    </Link> */}
                    <p className="mt-4 text-gray-600">Tarixi – 01.04.2025</p>
                </div>
            </div>
        </div>
    );
};

const ContentRu = () => {
    return (
        <div className="prose max-w-none">
            {/* Section 1 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">1. Общие условия</h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        1.1. Настоящее Соглашение определяет условия использования Пользователями
                        Сервиса https://darxx.az.
                    </p>
                    <p className="text-gray-700">
                        1.2. Для целей настоящего Пользовательского соглашения нижеуказанные термины
                        и определения имеют следующие значения:
                    </p>
                    <div className="pl-6 space-y-4">
                        <p className="text-gray-700">
                            1.2.1. Сервис — Интернет-ресурс (сайт), расположенный в сети Интернет по
                            адресу https://darxx.az, приложения к сайту на базе разных операционных
                            систем и другие сервисы, а также программное обеспечение, дизайн
                            (графическое оформление) сайта, приложений и других сервисов, база
                            данных, любой раздел (подраздел) сервисов, а также информация,
                            размещенная на сервисах Администрацией и Пользователями.
                        </p>
                        <p className="text-gray-700">
                            1.2.2. Администрация — Управление Сервиса осуществляется компанией
                            "DARXX Group" (ИНН: 1309299641), зарегистрированным и действующим в
                            соответствии с законодательством Азербайджанской Республики. Все
                            исключительные права собственности на Сервис принадлежат Компании.
                        </p>
                        <p className="text-gray-700">
                            1.2.3. Пользователь — любое дееспособное лицо, принявшее условия
                            настоящего соглашения и пользующееся услугами Сервиса.
                        </p>
                        <p className="text-gray-700">
                            1.2.4. Личный кабинет — это совокупность данных и настроек окружения
                            Пользователя установленных (размещённых) самим Пользователем. Любой
                            Пользователь вправе иметь только один Личный кабинет.
                        </p>
                        <p className="text-gray-700">
                            1.2.5. Личный счёт — счёт для учёта остатка средств Пользователя,
                            которые могут быть использованы для платежей только в рамках сайта
                            Darxx.az.
                        </p>
                        <p className="text-gray-700">
                            1.2.6. Персональная информация Пользователя — сведения или совокупность
                            сведений о Пользователе, которые Пользователь предоставляет о себе
                            самостоятельно при регистрации или в процессе использования Сервиса,
                            включая персональные данные Пользователя, информацию, которая
                            автоматически передается Администрации в процессе использования Сервиса,
                            в том числе IP-адрес, информация из cookie, информация о браузере
                            Пользователя и прочие данные о Пользователе.
                        </p>
                        <p className="text-gray-700">
                            1.2.7. Информация — любая информация, размещенная Пользователем или
                            Администрацией на Сервисе.
                        </p>
                        <p className="text-gray-700">
                            1.2.8. Спам — массовые, несанкционированные и/или неожидаемые
                            получателями почтовые и другие рассылки рекламного, информационного,
                            агитационного или иного характера.
                        </p>
                        <p className="text-gray-700">
                            1.2.9. Пакет услуг — коммерчески выгодный набор
                            услуг/бонусов/скидок/объявлений с дополнительными сервисами,
                            разработанный для пользователей занимающийся коммерческой деятельностью.
                            Приобретая пакет Пользователь получает определенные преимущества.
                        </p>
                        <p className="text-gray-700">
                            Сумма за оплаченный пакет услуг не подлежат возврату после его
                            активации.
                        </p>
                        <p className="text-gray-700">
                            1.2.10. Скидка — уменьшение фактической стоимости платных Сервисов,
                            применяемые для продвижения объявлений.
                        </p>
                        <p className="text-gray-700">
                            1.2.11. Недвижимость — это продукция, работы, услуги,
                            материально-технические ресурсы, имущественные и неимущественные права.
                        </p>
                        <p className="text-gray-700">
                            1.2.12. Стороны настоящего Соглашения — Администрация и Пользователь.
                        </p>
                    </div>
                    <p className="text-gray-700">
                        1.3. Любые термины и понятия, использующиеся в данном Пользовательском
                        соглашении и не нашедшие отражения в пункте «Термины и определения», будут
                        толковаться в соответствии со смыслом, вытекающим из текста
                        Пользовательского соглашения. В случае возникновения любых разногласий
                        относительно толкования термина или определения, используемого в
                        Пользовательском соглашении, применяться будет то толкование, которое будет
                        определено Администрацией.
                    </p>
                    <p className="text-gray-700">
                        1.4. Использование материалов и услуг Сервиса регулируется нормами
                        действующего законодательства, а также настоящим Соглашением.
                    </p>
                    <p className="text-gray-700">
                        1.5. Настоящее Соглашение является публичной офертой.
                    </p>
                    <p className="text-gray-700">
                        1.6. Пользуясь услугами Сервиса, Пользователь присоединяется к настоящему
                        Соглашению и принимает его условия и обязательства следовать инструкциям по
                        использованию услуг Сервиса.
                    </p>
                    <p className="text-gray-700">
                        1.7. В случае использования Сервиса от имени компании такая компания
                        принимает настоящее Соглашение и его условия.
                    </p>
                    <p className="text-gray-700">
                        1.8. Администрация вправе в любое время в одностороннем порядке изменять
                        условия настоящего Соглашения.
                    </p>
                    <p className="text-gray-700">
                        1.9. При несогласии Пользователя с условиями настоящего Соглашения или
                        внесенными в него изменениями он обязан отказаться от доступа к Сервису,
                        прекратить использование услуг Сервиса.
                    </p>
                    <p className="text-gray-700">
                        1.10. Настоящим Администрация предлагает Пользователям услуги по размещению
                        и поиску объявлений с использованием услуг Сервиса.
                    </p>
                    <p className="text-gray-700">
                        1.11. Предоставление отдельных услуг может регулироваться специальными
                        правилами и/или соглашениями.
                    </p>
                    <p className="text-gray-700">
                        1.12. Пользователь принимает положение о том, что все материалы и услуги
                        Сервиса или любая их часть могут сопровождаться рекламой. Пользователь
                        согласен с тем, что Администрация не несет какой-либо ответственности и не
                        имеет каких-либо обязательств в связи с такой рекламой. Администрация сайта
                        оставляет за собой право размещать рекламные баннеры в галерее объявлений
                        пользователей.
                    </p>
                    <p className="text-gray-700">
                        1.13. Регистрация на Сервисе является добровольной. В случае регистрации на
                        Сервисе Пользователь получает доступ к дополнительным услугам Сервиса.
                        Администрация оставляет за собой право в любой момент потребовать от
                        Пользователя подтверждения данных, указанных им при регистрации, и запросить
                        подтверждающие документы.
                    </p>
                    <p className="text-gray-700">
                        1.14. Пользователь обязуется сохранять свой пароль в секрете. Пользователь
                        несет ответственность за действия с использованием своего электронного
                        адреса и пароля, а также действия, которые выполняются в Личном кабинете
                        Пользователя. Пользователь имеет право пользоваться услугами Сервиса только
                        с использованием своего собственного электронного адреса и пароля. В случае
                        если у Пользователя есть основания подозревать о несанкционированном доступе
                        к его Личному кабинету, Пользователь обязуется сменить самостоятельно свой
                        пароль.
                    </p>
                    <p className="text-gray-700">
                        1.15. Администрация вправе использовать особые технические решения для
                        проверки правильности информации, предоставляемой Пользователями при
                        регистрации и/или при авторизации.
                    </p>
                    <p className="text-gray-700">
                        1.16. Администрация не может гарантировать, что Пользователь действительно
                        является тем, кем представляется, а информация, предоставленная
                        Пользователем при регистрации на Сервисе, является верной.
                    </p>
                    <p className="text-gray-700">
                        1.17. Пользователю рекомендуется общаться с возможными контрагентами,
                        используя для этого все инструменты, доступные на Сервисе.
                    </p>
                    <p className="text-gray-700">
                        1.18. Администрация оставляет за собой право по собственному усмотрению
                        прекратить доступ к услугам Пользователя, нарушающего условия настоящего
                        Соглашения.
                    </p>
                    <p className="text-gray-700">
                        1.19. Сервис имеет право ограничить или прекратить доступ Пользователя в
                        случае нарушения Пользователем прав других лиц или действующего
                        законодательства, а также по другим причинам по своему усмотрению.
                    </p>
                    <p className="text-gray-700">
                        1.20. Пользователь, доступ которого к услугам был прекращен, или сведения
                        которого перестали быть действительными, не имеет права регистрироваться
                        повторно без особого разрешения Администрации. Такой Пользователь также не
                        имеет права использовать учетные данные другого Пользователя для доступа к
                        Сервису и к его услугам.
                    </p>
                </div>
            </section>

            {/* Section 2 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    2. Использование Сервиса. Размещение объявлений
                </h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        2.1. Администрация предоставляет право размещать объявления на Сервисе всем
                        зарегистрированным и незарегистрированным Пользователям после заполнения
                        специальной формы.
                    </p>
                    <p className="text-gray-700">
                        2.2. Пользователь соглашается не предпринимать действий, которые могут
                        рассматриваться как нарушающие законодательство или нормы международного
                        права, в том числе в сфере интеллектуальной собственности, авторских и/или
                        смежных прав, а также любых действий, которые приводят или могут привести к
                        нарушению нормальной работы Сервиса.
                    </p>
                    <p className="text-gray-700">
                        2.3. Все сделки в отношении недвижимости, работ и услуг заключаются между
                        Пользователями напрямую. Сервис не является участником и/или посредником
                        сделок, совершаемых Пользователями посредством Сервиса. Администрация не
                        контролирует и не несет ответственности за такие сделки.
                    </p>
                    <p className="text-gray-700">
                        2.4. Комментарии и иные записи Пользователя на Сервисе не должны вступать в
                        противоречие с требованиями законодательства и общепринятыми нормами морали
                        и нравственности.
                    </p>
                    <p className="text-gray-700">
                        2.5. Пользователь предупрежден о том, что Администрация не несет
                        ответственности за посещение и использование им внешних ресурсов, ссылки на
                        которые могут содержаться на Сервисе. Администрация не несет ответственности
                        за содержание объявлений, ссылок на другие ресурсы и другую информацию,
                        указанную в описании объявлений.
                    </p>
                    <p className="text-gray-700">
                        2.6. С целью получения Администрацией права публиковать объявления, сведения
                        и информацию, предоставленную Пользователем, Пользователь передает
                        Администрации действующее повсеместно, бессрочное, безотзывное,
                        неисключительное право использования, распространения, публикации, сбора,
                        обработки, демонстрации, копирования, дублирования, воспроизведения
                        сведений, изображений, фотографий, видео и аудио материалов, баз данных,
                        публикаций, авторских прав и прав интеллектуальной собственности, а также
                        любой другой информации, предоставленной Пользователем на всех известных или
                        не известных информационных носителях. Перечисленные выше права
                        предоставляются Администрации безвозмездно. Пользователь предоставляет право
                        на доступ к размещенной им информации всем Пользователям Сервиса. При этом
                        Пользователь сохраняет за собой любые права интеллектуальной собственности
                        на размещенные им на Сервисе материалы.
                    </p>
                    <p className="text-gray-700">
                        2.7. Сервис не несет ответственности за нарушение прав третьих лиц в связи с
                        предоставлением Пользователем любой информации и данных.
                    </p>
                    <p className="text-gray-700">
                        2.8. Пользователь Сервиса обязуется размещать объявления в соответствии с
                        инструкциями Сервиса и предоставлять достоверную и полную информацию о
                        недвижимости и условиях его реализации. Пользователь обязан проверять
                        информацию о недвижимости, указанную в объявлении, и, в случае обнаружения
                        неверных или неполных данных, исправить или дополнить необходимые сведения в
                        объявлении.
                    </p>
                    <p className="text-gray-700">
                        2.9. Размещая объявление с недвижимостью Пользователь подтверждает, что он
                        имеет право осуществлять в отношении такой недвижимости действия, указанные
                        в объявлении.
                    </p>
                    <p className="text-gray-700">
                        2.10. Пользователь подтверждает, что обладает всеми необходимыми правами,
                        лицензиями, разрешениями на размещение информации и сведений в объявлениях
                        на Сервисе, включая все патенты, товарные знаки, коммерческие тайны, права
                        интеллектуальной собственности или же имеет соответствующее письменное
                        согласие, лицензию или разрешение третьих лиц для использования их имен,
                        изображений или других объектов.
                    </p>
                    <p className="text-gray-700">
                        2.11. Сервис имеет право запросить у Пользователя подтверждающую
                        документацию и/или дополнительную информацию касательно размещенной
                        недвижимости или касательно предоставленных Пользователем сведений. Сервис
                        имеет право задержать публикацию до предоставления такой документации или
                        информации.
                    </p>
                    <p className="text-gray-700">
                        2.12. Пользователь имеет право реализовывать на Сервисе любую принадлежащую
                        ему недвижимость, при условии, что для этого не требуется специальных
                        разрешений, а также при условии соблюдения действующих правил использования.
                    </p>
                    <p className="text-gray-700">
                        2.13. Чтобы поддерживать высокое качество услуг, Сервис оставляет за собой
                        право ограничить количество активных объявлений Пользователя на Сервисе, а
                        также ограничить действия Пользователя на Сервисе.
                    </p>
                    <p className="text-gray-700">
                        2.14. Описание недвижимости, указанное Пользователем в объявлении,
                        составляет условия продажи этой недвижимости.
                    </p>
                    <p className="text-gray-700">
                        2.15. Условия предоставления услуги или условия продажи и описание
                        недвижимости, указанные в объявлении, а также другие условия объявления, не
                        должны противоречить действующему законодательству и настоящему Соглашению,
                        как на момент размещения объявления, так и в дальнейшем. В случае если
                        какое-либо условие объявления становится или признается таким, которое не
                        соответствует законодательству или настоящему Соглашению в результате
                        внесения изменений в действующее законодательство и/или Соглашение, такие
                        условия или такое объявление должны быть дополнены или изменены
                        Пользователем таким образом, чтобы устранить любые несоответствия. В случае
                        невозможности внесения соответствующих изменений такое объявление должно
                        быть удалено Пользователем. При возникновении случаев, указанных в настоящем
                        пункте, Администрация оставляет за собой право без предварительного
                        уведомления Пользователя осуществлять действия по редактированию или
                        удалению таких объявлений.
                    </p>
                    <p className="text-gray-700">
                        2.16. На Сервисе запрещены объявления, публикация которых нарушает
                        действующее законодательство, противоречит общепринятым нормам морали,
                        является оскорбительной или неуместной, а также нарушает права третьих лиц.
                        Пользователь обязан удостовериться, что предложение не нарушает действующего
                        законодательства и условий настоящего Соглашения.
                    </p>
                    <p className="text-gray-700">
                        2.17. Использование платных услуг не гарантирует, что объявление не будет
                        заблокировано Администрацией при нарушении настоящего Соглашения. В случае
                        нарушения правил размещения объявлений денежные средства за оплаченные
                        услуги не возвращаются.
                    </p>
                    <p className="text-gray-700">
                        2.18. В объявлении запрещено оставлять ссылки на страницы интернет-сайтов,
                        содержащих предложения о реализации, использовании или иную информацию о
                        недвижимости.
                    </p>
                    <p className="text-gray-700">
                        2.19. Пользователь обязуется не оказывать поддержку и не распространять
                        информацию об услугах, предоставляемых:
                    </p>
                    <div className="pl-6 space-y-2">
                        <p className="text-gray-700">
                            2.19.1. другими торговыми площадками, интернет-аукционами и/или
                            интернет-магазинами;
                        </p>
                        <p className="text-gray-700">
                            2.19.2. другими сервисами, предлагающими товары и услуги, представленные
                            на Сервисе, за ту же либо меньшую плату;
                        </p>
                        <p className="text-gray-700">
                            2.19.3. другими сервисами, предлагающими товары и услуги, запрещенные к
                            продаже на Сервисе.
                        </p>
                    </div>
                    <p className="text-gray-700">
                        2.20. Пользователь обязуется не использовать автоматические программы для
                        получения доступа на Сервис без письменного разрешения Администрации.
                        Использование компьютерных программ, позволяющих размещать объявления, минуя
                        обычный порядок размещения объявлений, в отсутствие письменного разрешения
                        Администрации, запрещено.
                    </p>
                    <p className="text-gray-700">2.21. Помимо этого, Пользователь обязуется:</p>
                    <div className="pl-6 space-y-2">
                        <p className="text-gray-700">
                            2.21.1. не предпринимать никаких действий, которые могут привести к
                            большой нагрузке на инфраструктуру Сервиса;
                        </p>
                        <p className="text-gray-700">
                            2.21.2. не копировать, не воспроизводить, не изменять, не распространять
                            и не представлять общественности любую информацию, содержащуюся на
                            Сервисе без предварительного письменного разрешения Администрации;
                        </p>
                        <p className="text-gray-700">
                            2.21.3. не препятствовать работе Сервиса, а также не препятствовать
                            действию автоматических систем или процессов, с целью воспрепятствовать
                            или ограничить доступ на Сервис;
                        </p>
                    </div>
                    <p className="text-gray-700">
                        2.22. Сведения, предоставленные Пользователем, и его действия на Сервисе не
                        должны:
                    </p>
                    <div className="pl-6 space-y-2">
                        <p className="text-gray-700">
                            2.22.1. быть ложными, неточными или вводящими в заблуждение;
                        </p>
                        <p className="text-gray-700">
                            2.22.2. способствовать мошенничеству, обману или злоупотреблению
                            доверием;
                        </p>
                        <p className="text-gray-700">
                            2.22.3. вести к совершению сделок с крадеными или поддельными
                            предметами;
                        </p>
                        <p className="text-gray-700">
                            2.22.4. нарушать или посягать на собственность третьего лица, его
                            коммерческую тайну либо его право на неприкосновенность частной жизни;
                        </p>
                        <p className="text-gray-700">
                            2.22.5. содержать сведения, оскорбляющие чью-либо честь, достоинство или
                            деловую репутацию;
                        </p>
                        <p className="text-gray-700">
                            2.22.6. содержать клевету или угрозы кому бы то ни было;
                        </p>
                        <p className="text-gray-700">
                            2.22.7. призывать к совершению преступления, а также разжигать
                            межнациональную рознь;
                        </p>
                        <p className="text-gray-700">
                            2.22.8. способствовать, поддерживать или призывать к террористической и
                            экстремистской деятельности;
                        </p>
                        <p className="text-gray-700">
                            2.22.9. быть непристойными, либо носить характер порнографии;
                        </p>
                        <p className="text-gray-700">
                            2.22.10. содержать компьютерные вирусы, а также иные компьютерные
                            программы, направленные, в частности, на нанесение вреда,
                            неуполномоченное вторжение, тайный перехват либо присвоение данных любой
                            системы либо самой системы, либо ее части, либо личной информации или
                            иных данных (включая данные Сервиса);
                        </p>
                        <p className="text-gray-700">
                            2.22.11. содержать материалы рекламного характера;
                        </p>
                        <p className="text-gray-700">
                            2.22.12. нарушать интеллектуальные права третьих лиц, право на
                            изображение гражданина, и иные права третьих лиц;
                        </p>
                        <p className="text-gray-700">
                            2.22.13. иным образом нарушать действующее законодательство.
                        </p>
                    </div>
                    <p className="text-gray-700">
                        2.23. Пользователю запрещается размещать объявления на Сервисе, совершать
                        или исполнять сделки с использованием услуг на Сервисе, которые могут
                        привести к нарушению Сервисом и/или Пользователем действующего
                        законодательства.
                    </p>
                    <p className="text-gray-700">
                        2.24. Администрация имеет право рекламировать недвижимость, объявление в
                        отношении которого, размещено на Сервисе, способом, отличным от указанного
                        Пользователем при подаче объявления в отношении такой недвижимости.
                    </p>
                    <p className="text-gray-700">
                        2.25. Администрация имеет право перемещать, прерывать, завершать или
                        продлевать сроки демонстрации любого объявления по причинам, зависимым или
                        независимым от Сервиса.
                    </p>
                    <p className="text-gray-700">
                        2.26. Администрация имеет право прекратить демонстрацию любого объявления в
                        любое время по причинам, нарушающим правила, выложенным в настоящем
                        Соглашении, а также по причинам, нарушающим права других Пользователей или
                        нарушающих действующее законодательство, а также по другим причинам.
                    </p>
                    <p className="text-gray-700">
                        2.27. Администрация имеет право редактировать объявления, перемещать их в
                        другие рубрики, а также совершать любые другие действия с объявлениями
                        Пользователей.
                    </p>
                    <p className="text-gray-700">
                        2.28. Администрация имеет право отказать в размещении (публикации)
                        объявлений.
                    </p>
                    <p className="text-gray-700">
                        2.29. С требованиями к оформлению объявления (правилами размещения
                        объявлений в Сервисе) можно ознакомиться по этой ссылке.
                    </p>
                    <p className="text-gray-700">
                        2.30. Пользователь несёт полную и исключительную ответственность за
                        содержание объявлений согласно действующему законодательству.
                    </p>
                </div>
            </section>

            {/* Section 3 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">3. Платные услуги</h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        3.1. Пользователи могут заказать на Сервисе платные услуги.
                    </p>
                    <p className="text-gray-700">3.2. Виды платных услуг:</p>
                    <div className="pl-6 space-y-2">
                        <p className="text-gray-700">3.2.1. Поднятие в поиске</p>
                        <p className="text-gray-700">3.2.2. VIP</p>
                        <p className="text-gray-700">3.2.3. Премиум</p>
                        <p className="text-gray-700">3.2.4. Платные объявления</p>
                    </div>
                    <p className="text-gray-700">
                        3.3. Цены на услуги, а также порядок за каза платных услуг указаны на
                        соответствующих страницах Сервиса.
                    </p>
                    <p className="text-gray-700">
                        3.4. Пользователь Сервиса, оплативший услуги Сервиса, имеет право обратиться
                        к Администрации с просьбой возврата средств. Решение о возврате или отказе в
                        возврате денежных средств принимается Администрацией в одностороннем
                        порядке.
                    </p>
                    <p className="text-gray-700">
                        3.5. Администрация вправе отказать в возврате денежных средств Пользователю,
                        в случаях, если:
                    </p>
                    <div className="pl-6 space-y-2">
                        <p className="text-gray-700">
                            3.5.1. Пользователь систематически нарушает условия настоящего
                            Соглашения.
                        </p>
                        <p className="text-gray-700">
                            3.5.2. Если услуга была активирована, в том числе в случаях, если
                            объявление было удалено после модерации.
                        </p>
                        <p className="text-gray-700">
                            3.5.3. Пользователь разместил объявление о запрещённой недвижимости.
                        </p>
                        <p className="text-gray-700">
                            3.5.4. В случае возникновения каких-либо неполадок с платежной системой.
                            Сервис не несет ответственности за работу платежных систем, через
                            которые Пользователи оплачивают услуги Сервиса. Вопрос о возврате
                            денежных средств в таком случае разрешается в индивидуальном порядке.
                        </p>
                        <p className="text-gray-700">
                            3.5.5. В других случаях по решению Администрации.
                        </p>
                    </div>
                    <p className="text-gray-700">
                        3.6. Порядок возврата денежных средств определяется в каждом конкретном
                        случае между Администрацией и Пользователем.
                    </p>
                </div>
            </section>

            {/* Section 4 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">4. Бонусы</h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        4.1. Бонусы — средства на Личном счёте Darxx.az, которые можно использовать
                        только в рамках сайта. Бонусы нельзя обменять/заменить на денежный
                        эквивалент или передать третьим лицам. При использовании бонусов для покупки
                        платных услуг 1 бонус = 1 AZN.
                    </p>
                    <p className="text-gray-700">
                        Срок действия бонусов зависит от типа бонусов (бонусы в рамках пакета,
                        подарочные бонусы).
                    </p>
                    <p className="text-gray-700">
                        Количество бонусов отображается в Личном кабинете, во вкладке Бизнес.
                    </p>
                    <p className="text-gray-700">
                        4.2. Бонусы в рамках пакета – перечисляются на баланс Пакета после оплаты
                        инвойса или после покупки пакета в Личном кабинете. Подробнее о пакетах и
                        списании бонусов в рамках пакета можно ознакомиться в разделе Пакеты.
                    </p>
                    <p className="text-gray-700">
                        4.3. Подарочные бонусы – перечисляются на баланс Бонусов по усмотрению
                        Администрации. Срок действия определяет Администрация.
                    </p>
                    <p className="text-gray-700">
                        4.4. Основной баланс – средства на Личном счёте Darxx.az, которые
                        Пользователь может пополнить сам, посредством одним из доступных способов
                        (банковская карта, Portmanat, платёжный терминал).
                    </p>
                    <p className="text-gray-700">
                        4.5. Последовательность списания с Личного счёта:
                    </p>
                    <div className="pl-6 space-y-2">
                        <p className="text-gray-700">
                            • При наличии Бонусов оплата за услуги осуществляется в первую очередь
                            из балансов Бонусов на Личном счёте, а после окончания данных балансов,
                            из денежных средств Основного баланса.
                        </p>
                        <p className="text-gray-700">
                            • При наличии Баланса бонусов и Баланса пакета на Личном счёте
                            Пользователя, оплата за услуги с Личного счёта осуществляется в первую
                            очередь из Баланса пакета, а после с Баланса бонусов.
                        </p>
                    </div>
                    <p className="text-gray-700">
                        Списанные в связи с окончанием срока действия или по иным причинам, или
                        частично использованные бонусы, не подлежат компенсации.
                    </p>
                    <p className="text-gray-700">
                        В случае отказа Пользователя от использования Сайта, отмены/отказа от
                        какого-либо Сервиса по инициативе Пользователя и/или Администрации Сайта,
                        все Бонусы, ранее предоставленные Пользователю, безвозвратно списываются с
                        Личного счёта и не подлежат восстановлению.
                    </p>
                </div>
            </section>

            {/* Section 5 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">5. Коммуникация</h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        5.1. Администрация оставляет за собой право направлять Пользователям
                        электронные письма и/или короткие сообщения (SMS сообщения) на указанные ими
                        адреса электронной почты или телефонные номера. Сообщения Сервиса могут
                        публиковаться на Сервисе.
                    </p>
                    <p className="text-gray-700">
                        5.2. При этом Пользователь понимает, принимает и соглашается, что такими
                        письмами и сообщениями могут быть, но, не ограничиваясь: предложения по
                        заключению сделки от других Пользователей, предложения и сообщения иного
                        информационного и/или рекламного характера и прочие сообщения. Пользователь
                        понимает, принимает и соглашается, что такие сообщения и/или отдельные их
                        части могут иметь рекламный характер, а также могут содержать рекламные,
                        информационные и иные объявления.
                    </p>
                    <p className="text-gray-700">
                        5.3. Сообщения, опубликованные на Сервисе, считаются доставленными
                        Пользователю с момента их публикации.
                    </p>
                    <p className="text-gray-700">
                        5.4. Администрация не несет ответственности за пользование другими
                        Пользователями и/или автоматизированными системами (роботами) размещенной на
                        Сервисе формой для отправки сообщений.
                    </p>
                    <p className="text-gray-700">
                        5.5. Администрация не несет ответственности за использование другими
                        Пользователями и/или роботами телефонных номеров и электронных адресов,
                        размещенных Пользователем на страницах Сервиса.
                    </p>
                    <p className="text-gray-700">
                        5.6. Пользователь подтверждает, что Администрация имеет право передавать
                        третьим лицам адреса электронной почты и телефонные номера для целей
                        направления писем и сообщений Пользователям.
                    </p>
                    <p className="text-gray-700">
                        5.7. Переписка Пользователя с Администрацией или модераторами Сервиса
                        осуществляется с помощью электронного почтового ящика, адрес которого указан
                        на Сервисе.
                    </p>
                    <p className="text-gray-700">
                        5.8. Пользователю запрещено оставлять на Сервисе комментарии, обсуждения и
                        иные записи о действиях модераторов и Администрации.
                    </p>
                    <p className="text-gray-700">
                        5.9. Пользователь может отказаться в любой момент от получения сообщений на
                        свой номер телефона или электронный адрес, отправив запрос соответствующий
                        запрос.
                    </p>
                </div>
            </section>

            {/* Section 6 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    6. Программное обеспечение
                </h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        6.1. Администрация является исключительным собственником доменного имени, на
                        котором расположен сайт, самого сайта, мобильных приложений, а также всего
                        Сервиса и всего программного обеспечения Сервиса.
                    </p>
                    <p className="text-gray-700">
                        6.2. При загрузке программного обеспечения Администрация предоставляет
                        Пользователю личную бесплатную неисключительную лицензию на использование
                        программного обеспечения без права его передачи третьим лицам.
                    </p>
                    <p className="text-gray-700">
                        6.3. Такая лицензия предназначена исключительно для предоставления
                        Пользователю возможности пользования услугами Сервиса, и получения от них
                        выгод, согласно с функциями Сервиса.
                    </p>
                    <p className="text-gray-700">
                        6.4. Запрещается копировать, изменять, распространять, продавать
                        (реализовывать), менять или сдавать в аренду полностью или какую-либо часть
                        объектов интеллектуальной собственности (Сервиса) Администрации (в том числе
                        программного обеспечения), а также «взламывать» или пытаться получить
                        исходный код программного обеспечения без письменного разрешения
                        Администрации.
                    </p>
                </div>
            </section>

            {/* Section 7 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    7. Ограничение ответственности
                </h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        7.1. Вся информация (в том числе персональные данные), указанная
                        Пользователем на Сервисе, размещается Пользователем для реализации его
                        недвижимости.
                    </p>
                    <p className="text-gray-700">
                        7.2. Пользователь размещает ту или иную информацию о себе исключительно в
                        своих интересах, в том числе для облегчения установления связи с
                        Пользователем и/или идентификации Пользователя.
                    </p>
                    <p className="text-gray-700">
                        7.3. Размещая информацию о себе, Пользователь понимает и соглашается с тем,
                        что такая информация размещается на Сервисе в открытом доступе, то есть
                        доступна для ознакомления любому посетителю или Пользователям Сервиса.
                    </p>
                    <p className="text-gray-700">
                        7.4. Пользователь понимает и принимает на себя все риски, связанные с таким
                        размещением информации, в том числе, включая, но не ограничиваясь: риск
                        попадания адреса электронной почты в списки для рассылки спам-сообщений,
                        риск попадания адреса электронной почты к различного рода мошенникам, риск
                        попадания телефонного номера к SMS-спамерам и/или SMS-мошенникам и иные
                        риски, вытекающие из такого размещения информации.
                    </p>
                    <p className="text-gray-700">
                        7.5. Сервис не является организатором сделок в отношении недвижимости,
                        посредником, покупателем или продавцом.
                    </p>
                    <p className="text-gray-700">
                        7.6. Сервис не несет ответственность за совершение и исполнение
                        (осуществление) сделок Пользователями Сервиса, за убытки, утраченную выгоду,
                        доходы, финансовые убытки или косвенные, фактические, побочные или штрафные
                        убытки, причинённые в результате совершения сделок, а также в результате
                        незаконных деяний какого-либо лица.
                    </p>
                    <p className="text-gray-700">
                        7.7. Воспользовавшись услугами Сервиса, Пользователь подтверждает свое
                        согласие с тем, что он использует Сервис на свой страх и риск, несет все
                        риски, связанные с использованием размещенных на Сервисе объявлений.
                    </p>
                    <p className="text-gray-700">
                        7.8. Сервис является инструментом, который предоставляет возможность
                        Пользователям размещать объявления в отношении недвижимости, реализация
                        и/или приобретение которых разрешено законом, настоящим Соглашением и
                        другими правилами использования Сервиса.
                    </p>
                    <p className="text-gray-700">
                        7.9. Сервис не всегда проверяет объявления, размещенные Пользователями,
                        вследствие чего, качество, безопасность, законность и соответствие
                        недвижимости его описанию, а также возможность продавца реализовать и
                        покупателя приобрести недвижимость находятся вне контроля Сервиса.
                    </p>
                    <p className="text-gray-700">
                        7.10. Сервис не может контролировать достоверность информации, которая
                        размещается Пользователями в объявлениях.
                    </p>
                    <p className="text-gray-700">
                        7.11. Сервис, его Администрация, руководство и сотрудники, не несут никакой
                        ответственности за содержание размещенных на Сервисе объявлений, а также их
                        достоверность.
                    </p>
                    <p className="text-gray-700">
                        7.12. Администрация, ее руководство и сотрудники, не несут никакой
                        ответственности за содержание любых сообщений (в том числе, получаемых
                        Пользователями на почтовый ящик и/или мобильный телефон), а также за иное
                        использование контактных данных Пользователей.
                    </p>
                    <p className="text-gray-700">
                        7.13. Пользователь понимает, что факт размещения объявления на Сервисе не
                        является гарантией того, что предложение, реализация и/или приобретение
                        какой-либо недвижимости является действительным и легальным. Решение об
                        осуществлении сделки Пользователь принимает самостоятельно.
                    </p>
                    <p className="text-gray-700">
                        7.14. Насколько это разрешено законодательством, общая ответственность
                        Сервиса по любым претензиям ограничивается суммой, уплаченной Пользователем
                        за пользование услугами Сервиса или (по усмотрению Сервиса) повторным
                        предоставлением Пользователю этих услуг.
                    </p>
                    <p className="text-gray-700">
                        7.15. Пользователь соглашается, что все споры между Пользователем и другими
                        Пользователями и/или посетителями Сервиса (в том числе в результате
                        осуществления сделок) Пользователь разрешает самостоятельно без привлечения
                        Администрации.
                    </p>
                    <p className="text-gray-700">
                        7.16. Администрация не несет ответственности за любой доступ третьих лиц к
                        услугам Сервиса и/или к любой информации о Пользователях (в том числе
                        персональных данных), который был осуществлён без согласия (разрешения)
                        и/или ведома Администрации.
                    </p>
                    <p className="text-gray-700">
                        7.17. Пользователь согласен с тем, что Администрация не несет
                        ответственности и не имеет прямых или косвенных обязательств перед
                        Пользователем в связи с любыми возможными или возникшими потерями или
                        убытками, связанными с любым содержанием Сервиса и/или в результате
                        осуществлённых сделок Пользователем, регистрацией авторских прав и
                        сведениями о такой регистрации, недвижимости, доступными на Сервисе или
                        иными контактами Пользователя, в которые он вступил, используя размещенную
                        на Сервисе информацию.
                    </p>
                    <p className="text-gray-700">
                        7.18. Администрация не несёт ответственности за любые программные сбои,
                        поломки и прочие технические и программные неполадки, а также за ошибки,
                        программные вирусы, и т.п., которые могут быть переданы на Сервис или через
                        Сервис третьими лицами.
                    </p>
                    <p className="text-gray-700">
                        7.19. Пользователь обязуется действовать исключительно в соответствии с
                        действующим законодательством и настоящим Соглашением, а также нести в
                        соответствии с законодательством полную ответственность за собственные
                        действия и бездействие на Сервисе и при использовании услуг Сервиса.
                    </p>
                    <p className="text-gray-700">
                        7.20. В случае нарушения прав Пользователя другим Пользователем Сервиса
                        (неправомерное использование объекта интеллектуальной собственности и
                        прочее), Пользователь, чьи права нарушены, может обратиться к Администрации
                        или модераторам с соответствующей жалобой. Администрация обязуется
                        рассмотреть жалобу и, в случае её обоснованности, предпринять меры по
                        прекращению нарушения прав Пользователя.
                    </p>
                </div>
            </section>

            {/* Section 8 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    8. Срок действия правил использования
                </h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        8.1. Настоящее соглашение вступает в силу с момента начала пользования
                        Пользователем услугами Сервиса, независимо от факта регистрации Пользователя
                        или размещения объявления на Сервисе, и действуют бессрочно.
                    </p>
                    <p className="text-gray-700">
                        8.2. Пользователь имеет право прекратить свое право пользования услугами
                        Сервиса в любой момент. После этого Пользователь не имеет права размещать
                        новые Объявления.
                    </p>
                    <p className="text-gray-700">
                        8.3. Сервис оставляет за собой право по собственному усмотрению прекратить
                        доступ Пользователя. Пользователь, доступ которого к услугам был прекращен,
                        или сведения которого перестали быть действительными, не имеет права
                        регистрироваться повторно без особого разрешения Администрации, а также
                        такой Пользователь не имеет права использовать для доступа на Сервис учетные
                        данные другого Пользователя.
                    </p>
                </div>
            </section>

            {/* Section 9 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">9. Прочие условия</h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        9.1. В случае возникновения споров стороны настоящего Соглашения обязуются
                        их решать путём переговоров. Споры, возникающие при исполнении настоящего
                        Соглашения и предоставления услуг Сервисом, подлежат разрешению в
                        соответствии с действующим законодательством.
                    </p>
                    <p className="text-gray-700">
                        9.2. Ко всем спорам применяется законодательство АР.
                    </p>
                    <p className="text-gray-700">
                        9.3. Сервис оставляет за собой право в одностороннем порядке и без
                        уведомления Пользователей изменить настоящее Соглашение. Новая редакция
                        Соглашения вступает в силу от даты опубликования на Сервисе.
                    </p>
                    <p className="text-gray-700">
                        9.4. Ничто в Соглашении не может пониматься и трактоваться как установление
                        между Пользователем и Администрацией агентских отношений, отношений
                        Товарищества, отношений по совместной деятельности, отношений личного найма,
                        либо каких-то иных отношений, прямо не предусмотренных Соглашением.
                    </p>
                    <p className="text-gray-700">
                        9.5. Признание судом какого-либо положения Соглашения недействительным или
                        не подлежащим принудительному исполнению не влечет недействительности иных
                        положений Соглашения.
                    </p>
                    <p className="text-gray-700">
                        9.6. Бездействие со стороны Администрации в случае нарушения кем-либо из
                        Пользователей положений Соглашения не лишает Администрацию права предпринять
                        соответствующие действия в защиту своих интересов и прав позднее.
                    </p>
                    <p className="text-gray-700">
                        9.7. Все иные условия и обстоятельства, не предусмотренные настоящим
                        Соглашением, регулируются в отдельном индивидуальном порядке.
                    </p>
                </div>
            </section>

            {/* Footer */}
            <div className="mt-12 pt-8 border-t border-gray-200">
                <p className="text-gray-700">
                    Пользователь подтверждает, что ознакомлен со всеми пунктами настоящего
                    Соглашения и безусловно принимает их в полном объёме.
                </p>
                <div className="mt-6">
                    <h3 className="font-semibold text-gray-900">Дополнения:</h3>
                    {/* <Link to={paths.userAggrementExtra} className="mt-2 text-blue-600">
                        1. https://darxx.az Приложение № 1 к Пользовательскому соглашению
                    </Link> */}
                    <p className="mt-4 text-gray-600">Последнее обновление – 01.04.2025 г.</p>
                </div>
            </div>
        </div>
    );
};

const ContentEn = () => {
    return (
        <div className="prose max-w-none">
            {/* Section 1 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">1. General Terms</h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        1.1. This Agreement defines the terms of use of the https://darxx.az Service
                        by Users.
                    </p>
                    <p className="text-gray-700">
                        1.2. For the purposes of this User Agreement, the following terms and
                        definitions have the following meanings:
                    </p>
                    <div className="pl-6 space-y-4">
                        <p className="text-gray-700">
                            1.2.1. Service — an Internet resource (site) located on the Internet at
                            https://darxx.az, site applications based on different operating systems
                            and other services, as well as software, design (graphic design) of the
                            site, applications and other services, database, any section
                            (subsection) of the services, as well as information posted on the
                            services by the Administration and Users.
                        </p>
                        <p className="text-gray-700">
                            1.2.2. Administration — the Service is managed by the company "DARXX
                            MMC" (TIN: 1309299641), registered and operating in accordance with the
                            legislation of the Republic of Azerbaijan. All exclusive property rights
                            to the Service belong to the Company.
                        </p>
                        <p className="text-gray-700">
                            1.2.3. User — any legally capable person who has accepted the terms of
                            this agreement and uses the services of the Service.
                        </p>
                        <p className="text-gray-700">
                            1.2.4. Personal Account — a set of data and settings of the User's
                            environment installed (posted) by the User. Any User has the right to
                            have only one Personal Account.
                        </p>
                        <p className="text-gray-700">
                            1.2.5. Personal Account — an account for recording the balance of the
                            User's funds, which can be used for payments only within the Darxx.az
                            website.
                        </p>
                        <p className="text-gray-700">
                            1.2.6. User's personal information — information or a set of information
                            about the User that the User provides about himself/herself
                            independently upon registration or in the process of using the Service,
                            including the User's personal data, information that is automatically
                            transferred to the Administration in the process of using the Service,
                            including the IP address, cookie information, information about the
                            User's browser and other data about the User.
                        </p>
                        <p className="text-gray-700">
                            1.2.7. Information — any information posted by the User or the
                            Administration on the Service.
                        </p>
                        <p className="text-gray-700">
                            1.2.8. Spam — mass, unauthorized and/or unexpected by recipients
                            mailings and other mailings of an advertising, informational, propaganda
                            or other nature.
                        </p>
                        <p className="text-gray-700">
                            1.2.9. Service package — a commercially advantageous set of
                            services/bonuses/discounts/ads with additional services, developed for
                            users engaged in commercial activities. By purchasing a package, the
                            User receives certain benefits.
                        </p>
                        <p className="text-gray-700">
                            The amount for the paid service package is non-refundable after its
                            activation.
                        </p>
                        <p className="text-gray-700">
                            1.2.10. Discount — a reduction in the actual cost of paid Services used
                            to promote ads.
                        </p>
                        <p className="text-gray-700">
                            1.2.11. Real estate — products, works, services, material and technical
                            resources, property and non-property rights.
                        </p>
                        <p className="text-gray-700">
                            1.2.12. Parties to this Agreement — Administration and User.
                        </p>
                    </div>
                    <p className="text-gray-700">
                        1.3. Any terms and concepts used in this User Agreement and not reflected in
                        the "Terms and Definitions" section will be interpreted in accordance with
                        the meaning arising from the text of the User Agreement. In the event of any
                        disagreement regarding the interpretation of a term or definition used in
                        the User Agreement, the interpretation determined by the Administration will
                        apply.
                    </p>
                    <p className="text-gray-700">
                        1.4. The use of materials and services of the Service is regulated by the
                        norms of current legislation, as well as this Agreement.
                    </p>
                    <p className="text-gray-700">1.5. This Agreement is a public offer.</p>
                    <p className="text-gray-700">
                        1.6. By using the services of the Service, the User accedes to this
                        Agreement and accepts its terms and obligations to follow the instructions
                        for using the services of the Service.
                    </p>
                    <p className="text-gray-700">
                        1.7. In the case of using the Service on behalf of a company, such company
                        accepts this Agreement and its terms.
                    </p>
                    <p className="text-gray-700">
                        1.8. The Administration has the right to unilaterally change the terms of
                        this Agreement at any time.
                    </p>
                    <p className="text-gray-700">
                        1.9. If the User does not agree with the terms of this Agreement or the
                        changes made to it, he/she is obliged to refuse access to the Service and
                        stop using the Service.
                    </p>
                    <p className="text-gray-700">
                        1.10. The Administration hereby offers Users services for posting and
                        searching for ads using the Service.
                    </p>
                    <p className="text-gray-700">
                        1.11. The provision of individual services may be regulated by special rules
                        and/or agreements.
                    </p>
                    <p className="text-gray-700">
                        1.12. The User accepts the provision that all materials and services of the
                        Service or any part thereof may be accompanied by advertising. The User
                        agrees that the Administration does not bear any responsibility and has no
                        obligations in connection with such advertising. The Site Administration
                        reserves the right to place advertising banners in the gallery of users'
                        ads.
                    </p>
                    <p className="text-gray-700">
                        1.13. Registration on the Service is voluntary. In case of registration on
                        the Service, the User receives access to additional services of the Service.
                        The Administration reserves the right at any time to require the User to
                        confirm the data specified by him/her during registration and to request
                        supporting documents.
                    </p>
                    <p className="text-gray-700">
                        1.14. The User undertakes to keep his/her password secret. The User is
                        responsible for actions with the information using their email address and
                        password, as well as actions performed in the User's Personal Account. The
                        User has the right to use the Services of the Service only using their own
                        email address and password. If the User has reason to suspect unauthorized
                        access to their Personal Account, the User undertakes to change their
                        password independently.
                    </p>
                    <p className="text-gray-700">
                        1.15. The Administration has the right to use special technical solutions to
                        verify the accuracy of the information provided by Users during registration
                        and/or authorization.
                    </p>
                    <p className="text-gray-700">
                        1.16. The Administration cannot guarantee that the User is really who they
                        claim to be, and that the information provided by the User during
                        registration on the Service is correct.
                    </p>
                    <p className="text-gray-700">
                        1.17. The User is advised to communicate with potential counterparties using
                        all the tools available on the Service.
                    </p>
                    <p className="text-gray-700">
                        1.18. The Administration reserves the right, at its sole discretion, to
                        terminate access to the Services of a User who violates the terms of this
                        Agreement.
                    </p>
                    <p className="text-gray-700">
                        1.19. The Service has the right to limit or terminate the User's access if
                        the User violates the rights of other persons or current legislation, as
                        well as for other reasons at its own discretion.
                    </p>
                    <p className="text-gray-700">
                        1.20. A User whose access to the Services has been terminated, or whose
                        information has ceased to be valid, has no right to re-register without
                        special permission from the Administration. Such a User also has no right to
                        use the credentials of another User to access the Service and its services.
                    </p>
                </div>
            </section>

            {/* Section 2 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    2. Using the Service. Posting Advertisements
                </h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        2.1. The Administration grants the right to post advertisements on the
                        Service to all registered and unregistered Users after filling out a special
                        form.
                    </p>
                    <p className="text-gray-700">
                        2.2. The User agrees not to take actions that may be considered as violating
                        the law or international law, including in the field of intellectual
                        property, copyright and/or related rights, as well as any actions that lead
                        or may lead to a disruption of the normal operation of the Service.
                    </p>
                    <p className="text-gray-700">
                        2.3. All transactions regarding real estate, works and services are
                        concluded between Users directly. The Service is not a participant and/or
                        intermediary in transactions made by Users through the Service. The
                        Administration does not control and is not responsible for such
                        transactions.
                    </p>
                    <p className="text-gray-700">
                        2.4. Comments and other entries by the User on the Service must not conflict
                        with the requirements of the law and generally accepted norms of morality
                        and ethics.
                    </p>
                    <p className="text-gray-700">
                        2.5. The User is warned that the Administration is not responsible for
                        visiting and using external resources, links to which may be contained on
                        the Service. The Administration is not responsible for the content of
                        advertisements, links to other resources and other information specified in
                        the description of advertisements.
                    </p>
                    <p className="text-gray-700">
                        2.6. In order for the Administration to obtain the right to publish
                        advertisements, data and information provided by the User, the User grants
                        the Administration a worldwide, perpetual, irrevocable, non-exclusive right
                        to use, distribute, publish, collect, process, display, copy, duplicate,
                        reproduce information, images, photographs, video and audio materials,
                        databases, publications, copyrights and intellectual property rights, as
                        well as any other information provided by the User on all known or unknown
                        information media. The above rights are granted to the Administration free
                        of charge. The User grants the right to access the information posted by him
                        to all Users of the Service. At the same time, the User retains any
                        intellectual property rights to the materials posted by him on the Service.
                    </p>
                    <p className="text-gray-700">
                        2.7. The Service shall not be liable for the violation of the rights of
                        third parties in connection with the provision of any information and data
                        by the User.
                    </p>
                    <p className="text-gray-700">
                        2.8. The User of the Service undertakes to post advertisements in accordance
                        with the instructions of the Service and to provide reliable and complete
                        information about the real estate and the terms of its sale. The User is
                        obliged to check the information about the real estate specified in the
                        advertisement and, if incorrect or incomplete data is found, to correct or
                        supplement the necessary information in the advertisement.
                    </p>
                    <p className="text-gray-700">
                        2.9. By placing an advertisement with real estate, the User confirms that
                        he/she has the right to carry out the actions specified in the advertisement
                        in relation to such real estate.
                    </p>
                    <p className="text-gray-700">
                        2.10. The User confirms that he/she has all the necessary rights, licenses,
                        permissions to place information and details in advertisements on the
                        Service, including all patents, trademarks, trade secrets, intellectual
                        property rights, or has the appropriate written consent, license or
                        permission from third parties to use their names, images or other objects.
                    </p>
                    <p className="text-gray-700">
                        2.11. The Service has the right to request supporting documentation from the
                        User and/or additional information regarding the posted property or
                        regarding the information provided by the User. The Service has the right to
                        delay publication until such documentation or information is provided.
                    </p>
                    <p className="text-gray-700">
                        2.12. The User has the right to sell any property owned by him/her on the
                        Service, provided that this does not require special permits, and also
                        subject to compliance with the current rules of use.
                    </p>
                    <p className="text-gray-700">
                        2.13. In order to maintain high quality of services, the Service reserves
                        the right to limit the number of active ads of the User on the Service, as
                        well as to limit the User's actions on the Service.
                    </p>
                    <p className="text-gray-700">
                        2.14. The description of the property specified by the User in the ad
                        constitutes the terms of sale of this property.
                    </p>
                    <p className="text-gray-700">
                        2.15. The terms of service or the terms of sale and description of the
                        property specified in the ad, as well as other terms of the ad, must not
                        contradict the current legislation and this Agreement, both at the time of
                        posting the ad and in the future. If any condition of an advertisement
                        becomes or is recognized as being inconsistent with the law or this
                        Agreement as a result of changes to the current legislation and/or the
                        Agreement, such conditions or such advertisement must be supplemented or
                        changed by the User in such a way as to eliminate any discrepancies. If it
                        is impossible to make the appropriate changes, such advertisement must be
                        deleted by the User. In the event of the cases specified in this paragraph,
                        the Administration reserves the right to edit or delete such advertisements
                        without prior notice to the User.
                    </p>
                    <p className="text-gray-700">
                        2.16. Advertisements that violate current legislation, are contrary to
                        generally accepted standards of morality, are offensive or inappropriate, or
                        violate the rights of third parties are prohibited on the Service. The User
                        is obliged to make sure that the offer does not violate current legislation
                        and the terms of this Agreement.
                    </p>
                    <p className="text-gray-700">
                        2.17. The use of paid services does not guarantee that the advertisement
                        will not be blocked by the Administration for violating this Agreement. In
                        the event of a violation of the rules for posting advertisements, the money
                        for the paid services will not be returned.
                    </p>
                    <p className="text-gray-700">
                        2.18. The ad may not contain links to websites containing offers for sale,
                        use or other information about real estate.
                    </p>
                    <p className="text-gray-700">
                        2.19. The User undertakes not to provide support or distribute information
                        about services provided by:
                    </p>
                    <div className="pl-6 space-y-2">
                        <p className="text-gray-700">
                            2.19.1. other trading platforms, online auctions and/or online stores;
                        </p>
                        <p className="text-gray-700">
                            2.19.2. other services offering goods and services presented on the
                            Service for the same or lesser fee;
                        </p>
                        <p className="text-gray-700">
                            2.19.3. other services offering goods and services prohibited for sale
                            on the Service.
                        </p>
                    </div>
                    <p className="text-gray-700">
                        2.20. The User undertakes not to use automatic programs to gain access to
                        the Service without the written permission of the Administration. The use of
                        computer programs that allow posting ads, bypassing the usual procedure for
                        posting ads, without the written permission of the Administration is
                        prohibited.
                    </p>
                    <p className="text-gray-700">2.21. In addition, the User undertakes to:</p>
                    <div className="pl-6 space-y-2">
                        <p className="text-gray-700">
                            2.21.1. not to take any actions that may result in a heavy load on the
                            Service infrastructure;
                        </p>
                        <p className="text-gray-700">
                            2.21.2. not to copy, reproduce, modify, distribute or make available to
                            the public any information contained on the Service without the prior
                            written permission of the Administration;
                        </p>
                        <p className="text-gray-700">
                            2.21.3. not to interfere with the operation of the Service, as well as
                            not to interfere with the operation of automatic systems or processes,
                            in order to prevent or restrict access to the Service;
                        </p>
                    </div>
                    <p className="text-gray-700">
                        2.22. The information provided by the User and his actions on the Service
                        must not:
                    </p>
                    <div className="pl-6 space-y-2">
                        <p className="text-gray-700">2.22.1. be false, inaccurate or misleading;</p>
                        <p className="text-gray-700">
                            2.22.2. contribute to fraud, deception or abuse of trust;
                        </p>
                        <p className="text-gray-700">
                            2.22.3. lead to transactions with stolen or counterfeit items;
                        </p>
                        <p className="text-gray-700">
                            2.22.4. violate or infringe on the property of a third party, their
                            commercial secrets or their right to privacy;
                        </p>
                        <p className="text-gray-700">
                            2.22.5. contain information that offends anyone's honor, dignity or
                            business reputation;
                        </p>
                        <p className="text-gray-700">
                            2.22.6. contain slander or threats to anyone;
                        </p>
                        <p className="text-gray-700">
                            2.22.7. call for the commission of a crime, as well as incite ethnic
                            hatred;
                        </p>
                        <p className="text-gray-700">
                            2.22.8. promote, support or call for terrorist and extremist activities;
                        </p>
                        <p className="text-gray-700">
                            2.22.9. be obscene or of a pornographic nature;
                        </p>
                        <p className="text-gray-700">
                            2.22.10. contain computer viruses, as well as other computer programs
                            aimed, in particular, at causing harm, unauthorized intrusion, secret
                            interception or appropriation of data of any system or the system
                            itself, or part of it, or personal information or other data (including
                            Service data);
                        </p>
                        <p className="text-gray-700">2.22.11. contain advertising materials;</p>
                        <p className="text-gray-700">
                            2.22.12. violate the intellectual rights of third parties, the right of
                            and the image of the citizen, and other rights of third parties;
                        </p>
                        <p className="text-gray-700">
                            2.22.13. otherwise violate the current legislation.
                        </p>
                    </div>
                    <p className="text-gray-700">
                        2.23. The User is prohibited from posting ads on the Service, making or
                        executing transactions using services on the Service that may lead to a
                        violation of the current legislation by the Service and/or the User.
                    </p>
                    <p className="text-gray-700">
                        2.24. The Administration has the right to advertise real estate, the ad in
                        relation to which is posted on the Service, in a manner different from that
                        specified by the User when submitting the ad in relation to such real
                        estate.
                    </p>
                    <p className="text-gray-700">
                        2.25. The Administration has the right to move, interrupt, terminate or
                        extend the terms of display of any ad for reasons dependent or independent
                        of the Service.
                    </p>
                    <p className="text-gray-700">
                        2.26. The Administration has the right to stop displaying any ad at any time
                        for reasons that violate the rules set out in this Agreement, as well as for
                        reasons that violate the rights of other Users or violate the current
                        legislation, as well as for other reasons.
                    </p>
                    <p className="text-gray-700">
                        2.27. The Administration has the right to edit ads, move them to other
                        sections, and perform any other actions with Users' ads.
                    </p>
                    <p className="text-gray-700">
                        2.28. The Administration has the right to refuse to post (publish) ads.
                    </p>
                    <p className="text-gray-700">
                        2.29. You can read the requirements for the design of an ad (the rules for
                        posting ads in the Service) at this link.
                    </p>
                    <p className="text-gray-700">
                        2.30. The User bears full and exclusive responsibility for the content of
                        ads in accordance with applicable law.
                    </p>
                </div>
            </section>

            {/* Section 3 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">3. Paid Services</h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        3.1. Users can order paid services on the Service.
                    </p>
                    <p className="text-gray-700">3.2. Types of paid services:</p>
                    <div className="pl-6 space-y-2">
                        <p className="text-gray-700">3.2.1. Search promotion</p>
                        <p className="text-gray-700">3.2.2. VIP</p>
                        <p className="text-gray-700">3.2.3. Premium</p>
                        <p className="text-gray-700">3.2.4. Paid ads</p>
                    </div>
                    <p className="text-gray-700">
                        3.3. Prices for services, as well as the procedure for ordering paid
                        services are indicated on the corresponding pages of the Service.
                    </p>
                    <p className="text-gray-700">
                        3.4. The User of the Service who has paid for the services of the Service
                        has the right to contact the Administration with a request for a refund. The
                        decision to refund or refuse to refund funds is made by the Administration
                        unilaterally.
                    </p>
                    <p className="text-gray-700">
                        3.5. The Administration has the right to refuse to refund funds to the User
                        in cases where:
                    </p>
                    <div className="pl-6 space-y-2">
                        <p className="text-gray-700">
                            3.5.1. The User systematically violates the terms of this Agreement.
                        </p>
                        <p className="text-gray-700">
                            3.5.2. If the service was activated, including in cases where the ad was
                            deleted after moderation.
                        </p>
                        <p className="text-gray-700">
                            3.5.3. The User posted an ad about prohibited real estate.
                        </p>
                        <p className="text-gray-700">
                            3.5.4. In the event of any problems with the payment system. The Service
                            is not responsible for the operation of payment systems through which
                            Users pay for the services of the Service. The issue of refunding funds
                            in such a case is resolved on an individual basis.
                        </p>
                        <p className="text-gray-700">
                            3.5.5. In other cases, by decision of the Administration.
                        </p>
                    </div>
                    <p className="text-gray-700">
                        3.6. The procedure for refunding funds is determined in each specific case
                        between the Administration and the User.
                    </p>
                </div>
            </section>

            {/* Section 4 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">4. Bonuses</h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        4.1. Bonuses are funds on the Darxx.az Personal Account that can only be
                        used within the site. Bonuses cannot be exchanged/replaced for a cash
                        equivalent or transferred to third parties. When using bonuses to purchase
                        paid services, 1 bonus = 1 AZN.
                    </p>
                    <p className="text-gray-700">
                        The validity period of bonuses depends on the type of bonuses (bonuses
                        within a package, gift bonuses).
                    </p>
                    <p className="text-gray-700">
                        The number of bonuses is displayed in the Personal Account, in the Business
                        tab.
                    </p>
                    <p className="text-gray-700">
                        4.2. Bonuses within a package are transferred to the Package balance after
                        paying the invoice or after purchasing the package in the Personal Account.
                        More information about packages and writing off bonuses within a package can
                        be found in the Packages section.
                    </p>
                    <p className="text-gray-700">
                        4.3. Gift bonuses are transferred to the Bonuses balance at the discretion
                        of the Administration. The validity period is determined by the
                        Administration.
                    </p>
                    <p className="text-gray-700">
                        4.4. Main balance – funds on the Personal account of Darxx.az, which the
                        User can replenish himself, using one of the available methods (bank card,
                        Portmanat, payment terminal).
                    </p>
                    <p className="text-gray-700">
                        4.5. Sequence of write-off from the Personal account:
                    </p>
                    <div className="pl-6 space-y-2">
                        <p className="text-gray-700">
                            • If there are Bonuses, payment for services is made first from the
                            Bonus balances on the Personal account, and after the end of these
                            balances, from the funds of the Main balance.
                        </p>
                        <p className="text-gray-700">
                            • If there is a Bonus Balance and a Package Balance on the User's
                            Personal account, payment for services from the Personal account is made
                            first from the Package Balance, and then from the Bonus Balance.
                        </p>
                    </div>
                    <p className="text-gray-700">
                        Bonuses written off due to expiration or for other reasons, or partially
                        used, are not subject to compensation.
                    </p>
                    <p className="text-gray-700">
                        In case of the User's refusal to use the Site, cancellation/refusal of any
                        Service at the initiative of the User and/or the Site Administration, all
                        Bonuses previously provided to the User are irrevocably written off from the
                        Personal Account and are not subject to restoration.
                    </p>
                </div>
            </section>

            {/* Section 5 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">5. Communication</h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        5.1. The Administration reserves the right to send Users emails and/or short
                        messages (SMS messages) to the email addresses or phone numbers they
                        specify. Service messages may be published on the Service.
                    </p>
                    <p className="text-gray-700">
                        5.2. The User understands, accepts and agrees that such letters and messages
                        may include, but are not limited to: offers proposals to conclude a
                        transaction from other Users, offers and messages of other informational
                        and/or advertising nature and other messages. The User understands, accepts
                        and agrees that such messages and/or individual parts thereof may be of an
                        advertising nature and may also contain advertising, informational and other
                        announcements.
                    </p>
                    <p className="text-gray-700">
                        5.3. Messages published on the Service are considered delivered to the User
                        from the moment of their publication.
                    </p>
                    <p className="text-gray-700">
                        5.4. The Administration shall not be liable for the use by other Users
                        and/or automated systems (robots) of the form for sending messages posted on
                        the Service.
                    </p>
                    <p className="text-gray-700">
                        5.5. The Administration shall not be liable for the use by other Users
                        and/or robots of telephone numbers and email addresses posted by the User on
                        the pages of the Service.
                    </p>
                    <p className="text-gray-700">
                        5.6. The User confirms that the Administration has the right to transfer
                        email addresses and telephone numbers to third parties for the purpose of
                        sending letters and messages to Users.
                    </p>
                    <p className="text-gray-700">
                        5.7. The User's correspondence with the Administration or the Service
                        moderators is carried out using the e-mail address specified on the Service.
                    </p>
                    <p className="text-gray-700">
                        5.8. The User is prohibited from leaving comments, discussions, or other
                        records of the actions of moderators and the Administration on the Service.
                    </p>
                    <p className="text-gray-700">
                        5.9. The User may opt out of receiving messages to their phone number or
                        e-mail address at any time by sending a corresponding request.
                    </p>
                </div>
            </section>

            {/* Section 6 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">6. Software</h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        6.1. The Administration is the exclusive owner of the domain name on which
                        the site is located, the site itself, mobile applications, as well as the
                        entire Service and all software of the Service.
                    </p>
                    <p className="text-gray-700">
                        6.2. When downloading the software, the Administration provides the User
                        with a personal free non-exclusive license to use the software without the
                        right to transfer it to third parties.
                    </p>
                    <p className="text-gray-700">
                        6.3. Such license is intended solely to provide the User with the
                        opportunity to use the services of the Service and receive benefits from
                        them, in accordance with the functions of the Service.
                    </p>
                    <p className="text-gray-700">
                        6.4. It is prohibited to copy, modify, distribute, sell (implement), change
                        or lease all or any part of the intellectual property (Service) of the
                        Administration (including software), as well as "hack" or attempt to obtain
                        the source code of the software without the written permission of the
                        Administration.
                    </p>
                </div>
            </section>

            {/* Section 7 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    7. Limitation of Liability
                </h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        7.1. All information (including personal data) specified by the User on the
                        Service is posted by the User for the sale of his real estate.
                    </p>
                    <p className="text-gray-700">
                        7.2. The User posts this or that information about himself solely in his own
                        interests, including to facilitate the establishment of communication with
                        the User and / or identification of the User.
                    </p>
                    <p className="text-gray-700">
                        7.3. By posting information about himself, the User understands and agrees
                        that such information is posted on the Service in the public domain, that
                        is, available for review by any visitor or Users of the Service.
                    </p>
                    <p className="text-gray-700">
                        7.4. The User understands and accepts all risks associated with such posting
                        of information, including, but not limited to: the risk of the email address
                        being included in spam mailing lists, the risk of the email address being
                        included in the hands of various types of fraudsters, the risk of the phone
                        number being included in the hands of SMS spammers and/or SMS fraudsters,
                        and other risks arising from such posting of information.
                    </p>
                    <p className="text-gray-700">
                        7.5. The Service is not an organizer of real estate transactions, an
                        intermediary, a buyer or a seller.
                    </p>
                    <p className="text-gray-700">
                        7.6. The Service is not responsible for the execution and performance
                        (implementation) of transactions by the Users of the Service, for damages,
                        lost profits, income, financial losses or indirect, actual, incidental or
                        punitive damages caused as a result of transactions, as well as as a result
                        of illegal acts of any person.
                    </p>
                    <p className="text-gray-700">
                        7.7. By using the services of the Service, the User confirms their agreement
                        that they use the Service at their own risk and bear all risks associated
                        with the use of ads posted on the Service.
                    </p>
                    <p className="text-gray-700">
                        7.8. The Service is a tool that allows Users to post ads for real estate,
                        the sale and/or acquisition of which is permitted by law, this Agreement and
                        other rules for using the Service.
                    </p>
                    <p className="text-gray-700">
                        7.9. The Service does not always check ads posted by Users, as a result of
                        which the quality, safety, legality and compliance of real estate with its
                        description, as well as the ability of the seller to sell and the buyer to
                        purchase real estate are beyond the control of the Service.
                    </p>
                    <p className="text-gray-700">
                        7.10. The Service cannot control the accuracy of the information posted by
                        Users in ads.
                    </p>
                    <p className="text-gray-700">
                        7.11. The Service, its Administration, management and employees do not bear
                        any responsibility for the content of ads posted on the Service, as well as
                        their accuracy.
                    </p>
                    <p className="text-gray-700">
                        7.12. The Administration, its management and employees do not bear any
                        responsibility for the content of any messages (including those received by
                        Users by mail and/or mobile phone), as well as for any other use of Users'
                        contact information.
                    </p>
                    <p className="text-gray-700">
                        7.13. The User understands that the fact of posting an ad on the Service
                        does not guarantee that the offer, sale and/or purchase of any real estate
                        is valid and legal. The User makes the decision to carry out the transaction
                        independently.
                    </p>
                    <p className="text-gray-700">
                        7.14. To the extent permitted by law, the Service's total liability for any
                        claims is limited to the amount paid by the User for using the Service's
                        services or (at the discretion of the Service) the repeated provision of
                        these services to the User.
                    </p>
                    <p className="text-gray-700">
                        7.15. The User agrees that all disputes between the User and other Users
                        and/or visitors to the Service (including as a result of transactions) are
                        resolved by the User independently without involving the Administration.
                    </p>
                    <p className="text-gray-700">
                        7.16. The Administration shall not be liable for any third party access to
                        the Service and/or to any information about Users (including personal data),
                        which was carried out without the consent (permission) and/or knowledge of
                        the Administration.
                    </p>
                    <p className="text-gray-700">
                        7.17. The User agrees that the Administration shall not be liable and has no
                        direct or indirect obligations to the User in connection with any possible
                        or incurred losses or damages related to any content of the Service and/or
                        as a result of transactions made by the User, copyright registration and
                        information about such registration, real estate available on the Service or
                        other contacts of the User, which he entered into using the information
                        posted on the Service.
                    </p>
                    <p className="text-gray-700">
                        7.18. The Administration shall not be liable for any software failures,
                        breakdowns and other technical and software problems, as well as for errors,
                        software viruses, etc., which may be transmitted to the Service or through
                        the Service by third parties.
                    </p>
                    <p className="text-gray-700">
                        7.19. The User undertakes to act exclusively in accordance with the current
                        legislation and this Agreement, and to bear full responsibility for their
                        own actions and inactions on the Service and when using the Service in
                        accordance with the legislation.
                    </p>
                    <p className="text-gray-700">
                        7.20. In case of violation of the User's rights by another User of the
                        Service (illegal use of an intellectual property object, etc.), the User
                        whose rights have been violated may contact the Administration or moderators
                        with a corresponding complaint. The Administration undertakes to consider
                        the complaint and, if it is justified, take measures to stop the violation
                        of the User's rights.
                    </p>
                </div>
            </section>

            {/* Section 8 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    8. Validity of the Rules of Use
                </h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        8.1. This agreement comes into force from the moment the User starts using
                        the Service, regardless of the fact of the User's registration or posting an
                        ad on the Service, and is valid indefinitely.
                    </p>
                    <p className="text-gray-700">
                        8.2. The User has the right to terminate their right to use the Service at
                        any time. After that, the User has no right to post new Ads.
                    </p>
                    <p className="text-gray-700">
                        8.3. The Service reserves the right to terminate the User's access at its
                        own discretion. A User whose access to the Services has been terminated or
                        whose information has ceased to be valid has no right to re-register without
                        special permission from the Administration, and such a User has no right to
                        use the credentials of another User to access the Service.
                    </p>
                </div>
            </section>

            {/* Section 9 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">9. Other Terms</h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        9.1. In the event of disputes, the parties to this Agreement undertake to
                        resolve them through negotiations. Disputes arising during the execution of
                        this Agreement and the provision of services by the Service shall be
                        resolved in accordance with the current legislation.
                    </p>
                    <p className="text-gray-700">
                        9.2. The legislation of the AR shall apply to all disputes.
                    </p>
                    <p className="text-gray-700">
                        9.3. The Service reserves the right to unilaterally and without notifying
                        Users to change this Agreement. The new version of the Agreement shall enter
                        into force on the date of publication on the Service.
                    </p>
                    <p className="text-gray-700">
                        9.4. Nothing in the Agreement may be understood or interpreted as
                        establishing agency relations, partnership relations, joint activity
                        relations, personal employment relations, or any other relations between the
                        User and the Administration that are not expressly provided for in the
                        Agreement.
                    </p>
                    <p className="text-gray-700">
                        9.5. The recognition by the court of any provision of the Agreement as
                        invalid or unenforceable does not entail the invalidity of other provisions
                        of the Agreement.
                    </p>
                    <p className="text-gray-700">
                        9.6. Inaction on the part of the Administration in the event of a violation
                        by any of the Users of the provisions of the Agreement does not deprive the
                        Administration of the right to take appropriate actions to protect their
                        interests and rights later.
                    </p>
                    <p className="text-gray-700">
                        9.7. All other conditions and circumstances not provided for in this
                        Agreement are regulated on a separate individual basis.
                    </p>
                </div>
            </section>

            {/* Footer */}
            <div className="mt-12 pt-8 border-t border-gray-200">
                <p className="text-gray-700">
                    The User confirms that he/she has read all the clauses of this Agreement and
                    unconditionally accepts them in full.
                </p>
                <div className="mt-6">
                    <h3 className="font-semibold text-gray-900">Additions:</h3>
                    {/* <Link
                        href={paths.userAggrementExtra}
                        className="mt-2 text-blue-600"
                        target="_blank" 
                    >
                        1. https://darxx.az Appendix No. 1 to the User Agreement
                    </Link> */}
                    <p className="mt-4 text-gray-600">Last updated - 01.04.2025</p>
                </div>
            </div>
        </div>
    );
};
