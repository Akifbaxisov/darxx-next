'use client';

import { RenderIf } from '@/components/common/render-if';
import { useLanguage } from '@/hooks/use-language';
import { useTranslation } from 'react-i18next';
import { LANGUAGE_CODE } from '@/types';

export default function UserAgreementExtraPage() {
    const { t } = useTranslation();
    const { selectedLanguageCode } = useLanguage();

    return (
        <div className="container mx-auto p-6 bg-white rounded-2xl">
            <h1 className="text-3xl font-bold mb-4 text-center text-brend">
                {t('general.user-agreement-extra')}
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
            {/* Section 1 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">1. Məxfilik siyasəti</h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        1.1. Hazırkı məxfilik Siyasəti https://darxx.az Servisin İstifadəçi
                        Razılaşmasının ayrılmaz hissəsidir.
                    </p>
                    <p className="text-gray-700">
                        1.2. Hazırkı məxfilik Siyasəti İstifadəçinin şəxsi məlumatlarının alması,
                        saxlaması, işlənməsi, istifadəsi, açılması və müdafiəsi qaydasını müəyyən
                        edir.
                    </p>
                    <p className="text-gray-700">
                        1.3. İstifadəçilərin şəxsi məlumat bazası Administrasiyanın ünvanı üzrə
                        yerləşir.
                    </p>
                    <p className="text-gray-700">
                        1.4. Şəxsi məlumatlar Bazasının sərəncamçısı Administrasiyadır – "DARXX
                        Group" şirkətidir.
                    </p>
                    <p className="text-gray-700">
                        1.5. Elanın dərc edilməsi üçün formanı dolduran zaman və ya Servisdə
                        İstifadəçinin qeydiyyatı zamanı, və ya göndərmələrə abunə yazılma zamanı,
                        həmçinin də Servisdən istifadənin başqa hallarında, İstifadəçi
                        Administrasiyaya məlumatları və şəxsi məlumatları verir. Məlumatın
                        toplanması həmçinin Servisin İstifadəçilərinin sorğularının keçirilməsi yolu
                        ilə həyata keçirilə bilər. İstifadəçilərin sorğularında iştirak
                        İstifadəçilər icazəsi ilə həyata keçirilir.
                    </p>
                    <p className="text-gray-700">
                        1.6. İstifadəçi Servisə özü haqqında şəxsi məlumatların və istənilən başqa
                        informasiyanın verilməsi haqqında sərbəst və könüllü qərar qəbul edir,
                        həmçinin də bununla belə şəxsi məlumatların və informasiyanın Administrasiya
                        tərəfindən işlənməsinə, işlənməsi üçün onların Administrasiyanın tapşırığı
                        ilə hərəkət edən başqa İstifadəçilərə və/və ya üçüncü şəxslərə ötürülməsinə
                        öz razılığını bildirir.
                    </p>
                    <p className="text-gray-700">
                        1.7. Şəxsi məlumatların işlənməsi istənilən hərəkət və ya hərəkətlərin
                        toplanma, qeydiyyat, yığım, saxlama, uyğunlaşma, dəyişiklik, yeniləmə,
                        istifadə və yayılma kimi məcmusudur (yayılma, reallaşdırma, ötürülmə,
                        həmçinin xaricə) və şəxsi məlumatların, həmçinin informasiya
                        (avtomatlaşdırılmış) sistemlərinin istifadəsi ilə məhv edilməsidir.
                    </p>
                    <p className="text-gray-700">
                        1.8. Şəxsi məlumatların işlənməsinin məqsədləri, o cümlədən,
                        aşağıdakılardır:
                    </p>
                    <div className="pl-6 space-y-2">
                        <p className="text-gray-700">
                            1.8.1. Servisin, onun servislərinin və xidmətlərinin fəaliyyətinin
                            yaxşılaşması üçün statistik və analitik məlumatların alınması;
                        </p>
                        <p className="text-gray-700">
                            1.8.2. göstərilən xidmətlərin spektrinin genişləndirilməsi;
                        </p>
                        <p className="text-gray-700">
                            1.8.3. Servisin və ya üçüncü şəxslərin informasiya və ya reklam
                            xəbərlərinin alınması (yeni imkanlar, aksiyalar və başqa xəbərlər
                            haqqında xəbərdarlıq);
                        </p>
                        <p className="text-gray-700">
                            1.8.4. İstifadəçilərin və ya üçüncü şəxslərin qanunsuz və ya icazəsiz
                            hərəkətlərinin xəbərdarlığı və qabağının alınması;
                        </p>
                        <p className="text-gray-700">
                            1.8.5. qüvvədə olan qanunvericiliyin tələblərinə riayətin təminatı.
                        </p>
                    </div>
                    <p className="text-gray-700">
                        1.9. Servis İstifadəçilər haqqında növbəti informasiyanı toplayır:
                    </p>
                    <div className="pl-6 space-y-4">
                        <p className="text-gray-700">
                            1.9.1. Servisdən istifadə zamanı Administrasiyaya İstifadəçinin daxil
                            etdiyi şəxsi informasiyanı göstərir və ya başqa üsulla açır. Belə
                            informasiya, xüsusi halda (lakin, məhdudlaşdırılmadan), İstifadəçinin
                            adı və soyadı, elektron poçt ünvanı və parolu, telefon nömrəsi,
                            İstifadəçinin yerləşdiyi yer, həmçinin ünvanı ola bilər. Əgər İstifadəçi
                            sosial şəbəkənin profili vasitəsilə daxil olursa, Servis həmçinin belə
                            sosial şəbəkənin profilində yerləşdirilmiş informasiyanı toplaya bilər.
                            İstifadəçi ona verilmiş informasiyaya görə məsuliyyət daşıyır, halbuki
                            Servis İnternetdə İstifadəçinin məlumatlarının yayılması və dərc
                            edilməsi üçün kanalı verir.
                        </p>
                        <p className="text-gray-700">
                            1.9.2. Servisin, ona giriş zamanı, proqram təminatı tərəfindən avtomatik
                            toplanan texniki informasiya.
                        </p>
                    </div>
                    <p className="text-gray-700">
                        1.10. Servis, həmçinin də Administrasiya, irqi və ya etnik mənşə haqqında
                        məlumatları, siyasi, dini və dünyagörüşü məsləklər, siyasi partiyalara və
                        həmkarlar ittifaqlarına üzvlük, cinayət cəzasına məhkumluqlar, həmçinin də
                        sağlamlığa, cinsiyyət həyatına aid olan məlumatları, biometrik və ya genetik
                        məlumatları toplamır və işləmir.
                    </p>
                    <p className="text-gray-700">
                        1.11. Servis və Administrasiya Servisə aidiyyəti olmayan üçüncü şəxslərə
                        İstifadəçilər tərəfindən təqdim edilmiş heç bir şəxsi və ya başqa
                        məlumatları, İstifadəçinin belə icazəni verdiyi hal istisna olmaqla,
                        həmçinin də İstifadəçi razılaşması ilə və ya qanunvericiliklə nəzərdə
                        tutulmuş hallarda, vermir.
                    </p>
                    <p className="text-gray-700">
                        1.12. Servis və Administrasiya bəzi hallarda bəzi məlumatları Servislə
                        əməkdaşlıq edən və ya Administrasiya ilə bağlı olan şəxslərə verə bilər.
                    </p>
                    <p className="text-gray-700">
                        1.13. Administrasiya Servisdən istifadə prosesində İstifadəçilər tərəfindən
                        verilmiş informasiyanı və şəxsi məlumatları satmır və icarəyə vermir.
                    </p>
                    <p className="text-gray-700">
                        1.14. İstifadəçilər arasında qarşılıqlı təsiri yüngülləşdirmək üçün,
                        xidmətlər başqa İstifadəçilərin əlaqə informasiyasına məhdudlaşdırılmış
                        girişi nəzərdə tutur. Başqa İstifadəçilər tərəfindən verilmiş məlumatlardan
                        istifadə hüququ İstifadəçi razılaşması ilə məhdudlaşdırılır.
                    </p>
                    <p className="text-gray-700">
                        1.15. Servisin İstifadəçisi başqa İstifadəçi tərəfindən verilmiş
                        məlumatlardan, belə İstifadəçinin yazılı icazəsi olmadan və ya belə
                        məlumatlardan hər hansı başqa yolla istifadə etmək hüququnun təsdiqi olmadan
                        istifadə etməməyi öhdəsinə götürür. Servisdən istifadə ilə əlaqədar başqa
                        İstifadəçilər haqqında İstifadəçi tərəfindən alınmış bütün məlumatlar yalnız
                        Mallar barəsində sazişlərin icrasında istifadə edilə bilər. Beləliklə,
                        İstifadəçiyə düz reklam göndərməsi və ya arzu edilməyən elektron xəbərlərin
                        başqa göndərməsi məqsədləri üçün elektron ünvandan istifadə etməyə, başqa
                        İstifadəçinin telefon nömrəsi kimi, həmçinin xəbərsiz edilən qeyri-qanuni
                        hərəkətlərə və ya başqa İstifadəçinin xəbəri və razılığı olmadan həyata
                        keçirilmiş hərəkətlərə icazə verilmir.
                    </p>
                    <p className="text-gray-700">
                        1.16. Servisin İstifadəçisi onun Servisdən istifadə prosesində verdiyi şəxsi
                        və başqa məlumatları istənilən vaxt qismən dəyişdirmək, silmək və ya başqa
                        üsulla düzəliş etmək imkanına malikdir.
                    </p>
                    <p className="text-gray-700">
                        1.17. İstifadəçi onun göstərdiyi istənilən informasiyanın və məlumatların
                        dəqiqliyi və düzgünlüyü üçün məsuliyyət daşıyır.
                    </p>
                    <p className="text-gray-700">
                        1.18. Əgər İstifadəçi girişi, qeydiyyatı həyata keçirmişsə və OpenID
                        xidmətinin köməyi ilə Servisdən istifadə edirsə, İstifadəçi onun
                        məlumatlarının ötürülməsi və onlardan istifadə qaydasını belə xidmətin
                        parametrlərində qura bilər.
                    </p>
                    <p className="text-gray-700">
                        1.19. Servis və Administrasiya İstifadəçinin şəxsi məlumatlarının üçüncü
                        şəxslərin icazəsiz girişindən müdafiəsi üçün bütün səmərəli ölçüləri qəbul
                        edir.
                    </p>
                    <p className="text-gray-700">
                        1.20. Servis tərəfindən toplanmış və işlənmiş bütün şəxsi məlumatlar bir və
                        ya bir neçə qorunan korporativ şəbəkədən kənarda giriş olmayan serverdə
                        saxlanılır. Administrasiyanın İstifadəçilərin şəxsi və başqa
                        informasiyasından girişlə və istifadə ilə funksiyaları yerinə yetirən bütün
                        əməkdaşları üçüncü şəxslərə İstifadəçilər haqqında informasiyanın
                        yayılmaması haqqında razılaşma imzalamışlar.
                    </p>
                    <p className="text-gray-700">
                        1.21. Servisin İstifadəçisi şəxsi məlumatlarının Servisdən silinməsinə sorğu
                        göndərə bilər. Belə bir sorğu olduqda, onun haqqında toplanan bütün şəxsi
                        məlumatlar silinəcək və gələcəkdə Servisə girişin təmin edilməsinə zəmanət
                        verilməyəcək.
                    </p>
                    <p className="text-gray-700">
                        İstifadəçi haqqında şəxsi məlumatları silmək üçün darxx@darxx.az ilə əlaqə
                        saxlamalısınız.
                    </p>
                </div>
            </section>

            {/* Section 2 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    2. Cookies, veb-mayaklar, və oxşar texnologiyalar
                </h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        2.1. Servis informasiyanın saxlanılması üçün cookies fayllarından,
                        veb-mayaklardan və başqa oxşar texnologiyalardan istifadə edə bilər. Bu
                        fayllar veb-saytın və onun əlavələrinin istifadəsini yüngülləşdirmək məqsədi
                        ilə, Servis xidmətlərinin keyfiyyətinin artırılması məqsədi ilə (həmçinin
                        təhlükəsizlik), həmçinin reklam məqsədi ilə istifadə olunur.
                    </p>
                    <p className="text-gray-700">
                        2.2. Servis tərəfindən İstifadəçidən alınan istənilən informasiya, həmçinin
                        cookies fayllarının İstifadəçinin brauzerində yerləşdirilməsi, xəbərdarlıq
                        vasitəsilə və İstifadəçinin icazəsi ilə həyata keçirilir. Servisdən
                        istifadəni davam edərək, İstifadəçi Servisə cookies fayllarının
                        İstifadəçinin brauzerində saxlamasına öz icazəsini verir.
                    </p>
                    <p className="text-gray-700">
                        2.3. Servis cookies-dən və oxşar texnologiyalardan, İstifadəçinin
                        brauzerinin fəallığı prosesində İstifadəçinin qurğusunda qalan və cookies,
                        həmçinin də daha uzun müddətli dövr ərzində İstifadəçinin qurğusunda qalan
                        başqa oxşar texnologiyalardan istifadə edir. İstifadəçi belə cookies və
                        oxşar texnologiyaları bloklamaqda, silməkdə və ya kəsməkdə, əgər
                        İstifadəçinin qurğusu buna icazə verirsə, haqlıdır.
                    </p>
                    <div className="pl-6 space-y-4">
                        <p className="text-gray-700">
                            2.3.1. Cookies – kompüter terminologiyasında Servisdən alınmış mətn və
                            ya ikili məlumatlar şəklində informasiyanın təsviri üçün istifadə edilən
                            anlayışdır ki, İstifadəçidə saxlanılır, yəni brauzerdə, sonra isə, əgər
                            Servisin İstifadəçisi ona təkrar olaraq baş çəkirsə, Servisə yollanır.
                            Beləliklə, Servis baş çəkmə vaxtı İstifadəçinin brauzerini qeyd edir.
                            Cookies faylları sistemə giriş və statistika yığımı üçün lazımı
                            məlumatları yazaraq Servisdən istifadəni yüngülləşdirir. Cookies falları
                            özündə şəxsi məlumatları saxlamır.
                        </p>
                        <p className="text-gray-700">
                            2.3.2. Veb-mayaklar – Servisdə, həmçinin onun xidmətlərində, əlavələrdə,
                            mübadilə xəbərlərində, və İstifadəçini müəyyən etmək üçün adətən cookies
                            ilə uyğunluqda işləyən alətlərdə qoşula bilən kiçik qrafik təsvirlərdir
                            (həmçinin "nöqtə markörləri" və ya "Şəbəkə mayakları" kimi məlumdur).
                        </p>
                        <p className="text-gray-700">
                            2.3.3. Oxşar texnologiyalar – lokal ümumi obyektləri və ya lokal anbarı
                            və proqram veb-əlavələrinin başqa metodları istifadə edən, brauzerdə və
                            ya qurğuda informasiyanı saxlayan, "flashcookies" "HTML 5 cookies" kimi,
                            texnologiyalardır. Bu texnologiyalar İstifadəçinin bütün brauzerlərində
                            işləyə bilər, bəzi hallarda isə tamamilə brauzerlə idarə oluna bilmirlər
                            və İstifadəçi tərəfindən təyin edilmiş əlavələr və ya qurğular
                            vasitəsilə bilavasitə idarəetməni tələb edə bilərlər.
                        </p>
                    </div>
                    <p className="text-gray-700">
                        2.4. Cookies-ə və oxşar texnologiyalara icazə olunmamış girişin qarşısını
                        almaq üçün Administrasiya bütün təhlükəsizlik tədbirlərini görür. İstifadəçi
                        analoji təhlükəsizlik tədbirlərini görməyi öhdəsinə götürür. Administrasiya
                        zəmanət verir ki, yalnız Administrasiya və/və ya Servis xidmətlərinin
                        səlahiyyətli təchizatçıları cookies məlumatlarına girişə malikdirlər.
                    </p>
                    <p className="text-gray-700">
                        2.5. Servisin xidmətlərinin təchizatçıları Servisin müxtəlif aspektləri ilə
                        kömək edən şirkətlərdir. Administrasiya Servisin uyğun olan xidmətlərinin
                        İstifadəçiyə verilməsi, həmçinin də Servisin bilavasitə fəaliyyəti ilə bağlı
                        başqa məqsədlər üçün xidmətlərin bəzi səlahiyyətli təchizatçılarından
                        istifadə edir. Xidmətlərin belə təchizatçıları həmçinin Servisin (kənar
                        cookies) xidmətləri vasitəsilə cookies-i İstifadəçinin qurğusunda yerləşdirə
                        bilərlər. Onlar həmçinin başqa informasiyanı, məsələn, IP-ünvan və ya başqa
                        eyniləşdiriciləri, toplaya bilərlər.
                    </p>
                    <p className="text-gray-700">
                        2.6. Servisin yuxarıda göstərilmiş texnologiyalardan istifadə vasitəsilə
                        toplayıb və saxladığı istənilən informasiyadan İstifadəçinin icazəsi ilə
                        istifadə olunur.
                    </p>
                    <p className="text-gray-700">
                        2.7. İstifadəçi brauzerin və ya qurğunun parametrlərində cookies-i idarə edə
                        bilər. İnformasiyanın toplanmasından və saxlanılmasından imtina üçün
                        brauzerin parametrlərində "Cookies-i saxlamamaq" bəndində bayraqcığı qurmaq,
                        həmçinin "Cookies-i təmizləmək" düyməsini basmaq lazımdır.
                    </p>
                    <p className="text-gray-700">
                        2.8. Sistemdə olan texniki xarakterli informasiya, məsələn, ip-ünvanlar,
                        Servis tərəfindən şəbəkə avadanlığının xidməti üçün, həmçinin statistik və
                        başqa informasiyanın ümumiləşdirilməsi üçün istifadə olunur.
                    </p>
                    <p className="text-gray-700">
                        2.9. İstifadəçinin fərdi ehtiyaclarına və maraqlarına uyğunlaşdırılan
                        verilən servislərin yüksək keyfiyyətli təminatı məqsədi ilə Servis
                        İstifadəçinin sistemə son girişinin məlumatlarını saxlayır.
                    </p>
                </div>
            </section>

            {/* Section 3 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    3. Məxfiliyin siyasətinə dəyişikliklərin daxil etməsi
                </h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        3.1. Administrasiya Məxfilik Siyasətinə dəyişikliklər edə, silə və ya
                        qaydalarını yeniləyə bilər.
                    </p>
                    <p className="text-gray-700">
                        3.2. Əgər İstifadəçi daxil edilmiş dəyişikliklərlə razı deyilsə, o Servisdən
                        istifadəni dayandırmalıdır. Əgər İstifadəçi Servisdən istifadə etməyə davam
                        edirsə, o razılaşır və bütün dəyişiklikləri və Məxfilik siyasətinin yeni
                        redaksiyasını bütövlükdə qəbul edir.
                    </p>
                </div>
            </section>
        </div>
    );
};

const ContentRu = () => {
    return (
        <div className="prose max-w-none">
            {/* Section 1 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    1. Политика конфиденциальности
                </h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        1.1. Настоящая Политика конфиденциальности является неотъемлемой частью
                        Пользовательского соглашения Сервиса https://darxx.az
                    </p>
                    <p className="text-gray-700">
                        1.2. Настоящая Политика конфиденциальности устанавливает порядок получения,
                        хранения, обработки, использования, раскрытия и защиты персональных данных
                        Пользователя.
                    </p>
                    <p className="text-gray-700">
                        1.3. База персональных данных Пользователей находится по адресу
                        Администрации.
                    </p>
                    <p className="text-gray-700">
                        1.4. Распорядителем Базы персональных данных является Администрация –
                        компания "DARXX Group".
                    </p>
                    <p className="text-gray-700">
                        1.5. При заполнении формы для публикации объявления или при регистрации
                        Пользователя на Сервисе, или при подписке на рассылку, а также в других
                        случаях использования Сервиса, Пользователь предоставляет Администрации
                        сведения и персональные данные. Сбор информации может также осуществляться
                        путем проведения опросов Пользователей Сервиса. Участие в опросах
                        Пользователей осуществляется с согласия Пользователей.
                    </p>
                    <p className="text-gray-700">
                        1.6. Пользователь самостоятельно и добровольно принимает решение о
                        предоставлении Сервису персональных данных о себе и любой другой информации,
                        а также настоящим заявляет о своем согласии на обработку Администрацией
                        таких персональных данных и информации, их передачу для обработки другим
                        Пользователям и/или третьим лицам, действующих по поручению Администрации.
                    </p>
                    <p className="text-gray-700">
                        1.7. Обработкой персональных данных является любое действие или совокупность
                        действий, таких как сбор, регистрация, накопление, хранение, адаптирование,
                        изменение, возобновление, использование и распространение (распространение,
                        реализация, передача, в том числе за границу) и уничтожение персональных
                        данных, в том числе с использованием информационных (автоматизированных)
                        систем.
                    </p>
                    <p className="text-gray-700">
                        1.8. Целями обработки персональных данных является, в том числе:
                    </p>
                    <div className="pl-6 space-y-2">
                        <p className="text-gray-700">
                            1.8.1. получение статистических и аналитических данных для улучшения
                            функционирования Сервиса, его сервисов и услуг;
                        </p>
                        <p className="text-gray-700">
                            1.8.2. расширение спектра оказываемых услуг;
                        </p>
                        <p className="text-gray-700">
                            1.8.3. получение информационных (уведомление о новых возможностях,
                            акциях и других новостях) или рекламных сообщений Сервиса или третьих
                            лиц;
                        </p>
                        <p className="text-gray-700">
                            1.8.4. предупреждение или пресечение незаконных или несанкционированных
                            действий Пользователей, или третьих лиц;
                        </p>
                        <p className="text-gray-700">
                            1.8.5. обеспечение соблюдения требований действующего законодательства.
                        </p>
                    </div>
                    <p className="text-gray-700">
                        1.9. Сервис собирает о Пользователях следующую информацию:
                    </p>
                    <div className="pl-6 space-y-4">
                        <p className="text-gray-700">
                            1.9.1. персональную (личную) информацию, которую Пользователь вносит,
                            показывает или другим способом раскрывает Администрации при
                            использовании Сервиса. Такой информацией может быть, в частности (но, не
                            ограничиваясь), имя и фамилия (наименование) Пользователя, адрес
                            электронной почты и пароль, номер телефона, расположение Пользователя, а
                            также адрес. Если Пользователь входит через профиль социальной сети,
                            Сервис может также собирать информацию, размещенную в профиле такой
                            социальной сети. Пользователь несет ответственность за предоставленную
                            им информацию, в то время как Сервис предоставляет канал для
                            распространения и публикации сведений Пользователя в Интернете.
                        </p>
                        <p className="text-gray-700">
                            1.9.2. техническая информация, автоматически собираемая программным
                            обеспечением Сервиса во время его посещения.
                        </p>
                    </div>
                    <p className="text-gray-700">
                        1.10. Сервис, а также Администрация не собирает и не обрабатывает данные о
                        расовом или этническом происхождении, политических, религиозных и
                        мировоззренческих убеждениях, членстве в политических партиях и
                        профессиональных союзах, осуждения к уголовному наказанию, а также данные,
                        касающиеся здоровья, половой жизни, биометрические или генетические данные.
                    </p>
                    <p className="text-gray-700">
                        1.11. Сервис и Администрация не передают третьим лицам, не имеющим отношения
                        к Сервису, никакие персональные или другие данные, предоставленные
                        Пользователями, за исключением случаев, если Пользователь предоставил такое
                        разрешение, а также в случаях, предусмотренных Пользовательским соглашением
                        или законодательством.
                    </p>
                    <p className="text-gray-700">
                        1.12. Сервис и Администрация в некоторых случаях может передавать некоторые
                        данные лицам, которые сотрудничают с Сервисом или являются связанными с
                        Администрацией.
                    </p>
                    <p className="text-gray-700">
                        1.13. Администрация не продает и не передает в аренду информацию и
                        персональные данные, предоставленные Пользователями в процессе использования
                        Сервиса.
                    </p>
                    <p className="text-gray-700">
                        1.14. Чтобы облегчить взаимодействие между Пользователями, услуги
                        подразумевают ограниченный доступ к контактной информации других
                        Пользователей. Право использования сведений, предоставленных другими
                        Пользователями, ограничивается Пользовательским соглашением.
                    </p>
                    <p className="text-gray-700">
                        1.15. Пользователь Сервиса обязуется не использовать данные, предоставленные
                        другим Пользователем, без письменного разрешения такого Пользователя или без
                        подтверждения каким-либо другим способом права использовать такие сведения.
                        Все сведения, полученные Пользователем о других Пользователях в связи с
                        использованием Сервиса, могут быть использованы только для совершения и
                        исполнения сделок в отношении Товаров. Таким образом, Пользователю не
                        разрешается использовать электронный адрес, ровно, как и номер телефона
                        другого Пользователя для целей прямой рекламной рассылки или другой рассылки
                        нежелательных электронных сообщений, а также для противоправных действий или
                        действий, совершаемых без ведома и согласия другого Пользователя.
                    </p>
                    <p className="text-gray-700">
                        1.16. Пользователь Сервиса имеет возможность в любое время частично
                        изменять, удалять или другим способом редактировать персональные и другие
                        данные, переданные им в процессе использования Сервиса.
                    </p>
                    <p className="text-gray-700">
                        1.17. Пользователь несет ответственность за точность и правильность
                        указанной им любой информации и данных.
                    </p>
                    <p className="text-gray-700">
                        1.18. Если Пользователь осуществил вход, регистрацию и использует Сервис с
                        помощью услуги OpenID, Пользователь может настроить порядок передачи и
                        использования его данных в настройках такого сервиса.
                    </p>
                    <p className="text-gray-700">
                        1.19. Сервис и Администрация принимает все разумные меры для защиты
                        персональных данных Пользователя от несанкционированного доступа третьих
                        лиц.
                    </p>
                    <p className="text-gray-700">
                        1.20. Все персональные данные, которые собираются и обрабатываются Сервисом,
                        хранятся на одном или нескольких защищенных серверах, к которым нет доступа
                        вне корпоративной сети. Все сотрудники Администрации, которые выполняют
                        функции с доступом и использованием персональной и другой информации
                        Пользователей, подписали соглашение о неразглашении информации о
                        Пользователях третьим лицам.
                    </p>
                    <p className="text-gray-700">
                        1.21. Пользователь может запросить удаление своих персональных данных из
                        Сервиса. По такому запросу мы удалим все собранные о нём персональные данные
                        и не сможем более гарантировать предоставление доступа к Сервису.
                    </p>
                    <p className="text-gray-700">
                        Для удаления персональных данных о Пользователе, необходимо обратиться по
                        адресу darxx@darxx.az.
                    </p>
                </div>
            </section>

            {/* Section 2 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    2. Cookies, веб-маяки, и подобные технологии
                </h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        2.1. Сервис может использовать файлы cookies, веб-маяки и другие подобные
                        технологии для хранения информации. Данные файлы используются с целью
                        облегчить пользование веб-сайта и его приложений, с целью повышения качества
                        услуг Сервиса (в том числе безопасности), а также в рекламных целях.
                    </p>
                    <p className="text-gray-700">
                        2.2. Любая информация, получаемая Сервисом от Пользователя, а также
                        размещение файлов cookies на браузере Пользователя осуществляется через
                        уведомление и с согласия Пользователя. Продолжая использование Сервиса,
                        Пользователь даёт своё разрешение Сервису на хранение на браузере
                        Пользователя файлов cookies.
                    </p>
                    <p className="text-gray-700">
                        2.3. Сервис использует cookies и подобные технологии, которые остаются на
                        устройстве Пользователя в процессе активности браузера Пользователя и
                        cookies, а также другие подобные технологии, которые остаются на устройстве
                        Пользователя в течение более длительного периода. Пользователь вправе
                        блокировать, удалять или отключать такие cookies и подобные технологии, если
                        устройство Пользователя позволяет это.
                    </p>
                    <div className="pl-6 space-y-4">
                        <p className="text-gray-700">
                            2.3.1. Cookies – в компьютерной терминологии понятие, используемое для
                            описания информации в виде текстовых или бинарных данных, полученных от
                            Сервиса, которая хранится у Пользователя, то есть на браузере, а затем
                            отправляется на Сервис, если Пользователь Сервиса повторно его посещает.
                            Таким образом, Сервис отмечает браузер Пользователя при посещении. Файлы
                            cookies облегчают пользование Сервисом, записывая данные, необходимые
                            для входа в систему и сбора статистики. Файлы cookies не содержат
                            персональных данных.
                        </p>
                        <p className="text-gray-700">
                            2.3.2. Веб-маяки – небольшие графические изображения (также известные
                            как "точечные маркеры" или "Сетевые маяки"), которые могут быть включены
                            на Сервисе, а также его сервисах, приложениях, обмене сообщениями, и
                            инструментах, которые обычно работают в сочетании с cookies, чтобы
                            определить Пользователя.
                        </p>
                        <p className="text-gray-700">
                            2.3.3. Подобные технологии – технологии, которые хранят информацию в
                            браузере или устройстве, использующие локальные общие объекты или
                            локальное хранилище, такие как «flash cookies», «HTML 5 cookies», и
                            другие методы программных веб-приложений. Эти технологии могут работать
                            во всех браузерах Пользователя, а в некоторых случаях не могут быть
                            полностью управляемыми браузером и могут потребовать управления
                            непосредственно через установленные Пользователем приложения или
                            устройства.
                        </p>
                    </div>
                    <p className="text-gray-700">
                        2.4. Администрация предпринимает все меры безопасности, чтобы предотвратить
                        несанкционированный доступ к cookies и подобным технологиям. Пользователь
                        обязывается предпринимать аналогичные меры безопасности. Администрация
                        гарантирует, что только Администрация и/или уполномоченные поставщики услуг
                        Сервиса имеют доступ к данным cookies.
                    </p>
                    <p className="text-gray-700">
                        2.5. Поставщики услуг Сервиса являются компаниями, которые помогают с
                        различными аспектами Сервиса. Администрация использует некоторых
                        уполномоченных поставщиков услуг для предоставления Пользователю
                        соответствующих услуг Сервиса, а также других целей, связанных
                        непосредственно с деятельностью Сервиса. Такие поставщики услуг могут также
                        размещать cookies на устройстве Пользователя через услуги Сервиса (сторонние
                        cookies). Они могут также собирать другую информацию, например, IP-адрес или
                        другие идентификаторы.
                    </p>
                    <p className="text-gray-700">
                        2.6. Любая информация, которую собирает и хранит Сервис посредством
                        использования обозначенных выше технологий, используется с согласия
                        Пользователя.
                    </p>
                    <p className="text-gray-700">
                        2.7. Пользователь может управлять cookies в настройках браузера или
                        устройства. Для отказа от сбора и хранения информации необходимо в
                        настройках браузера установить флажок в пункте «Не сохранять cookies», а
                        также нажать на кнопку «Очистить cookies».
                    </p>
                    <p className="text-gray-700">
                        2.8. Информация технического характера, содержащаяся в системе, например,
                        ip-адреса, используется Сервисом для обслуживания сетевого оборудования, а
                        также для обобщения статистической и другой информации.
                    </p>
                    <p className="text-gray-700">
                        2.9. Сервис сохраняет данные последнего доступа Пользователя в систему, с
                        целью обеспечения высокого качества предоставляемых сервисов,
                        приспосабливаемых к индивидуальным потребностям и интересам Пользователя.
                    </p>
                </div>
            </section>

            {/* Section 3 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    3. Внесение изменений в политику конфиденциальности
                </h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        3.1. Администрация может вносить изменения, удалять или обновлять правила
                        Политики конфиденциальности.
                    </p>
                    <p className="text-gray-700">
                        3.2. В случае если Пользователь не согласен с внесенными изменениями, он
                        обязан прекратить использование Сервиса. В случае если Пользователь
                        продолжает использовать Сервис, он соглашается и принимает все изменения и
                        новую редакцию Политики конфиденциальности в целом.
                    </p>
                </div>
            </section>
        </div>
    );
};

const ContentEn = () => {
    return (
        <div className="prose max-w-none">
            {/* Section 1 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">1. Privacy Policy</h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        1.1. This Privacy Policy is an integral part of the User Agreement of the
                        Service https://darxx.az
                    </p>
                    <p className="text-gray-700">
                        1.2. This Privacy Policy establishes the procedure for receiving, storing,
                        processing, using, disclosing and protecting the User's personal data.
                    </p>
                    <p className="text-gray-700">
                        1.3. The User's personal data base is located at the Administration's
                        address.
                    </p>
                    <p className="text-gray-700">
                        1.4. The administrator of the Personal Data Base is the Administration - the
                        company "DARXX Group".
                    </p>
                    <p className="text-gray-700">
                        1.5. When filling out the form for publishing an ad or when registering the
                        User on the Service, or when subscribing to the mailing list, as well as in
                        other cases of using the Service, the User provides the Administration with
                        information and personal data. Information can also be collected by
                        conducting surveys of the Service's Users. Participation in User surveys is
                        carried out with the consent of the Users.
                    </p>
                    <p className="text-gray-700">
                        1.6. The User independently and voluntarily decides to provide the Service
                        with personal data about themselves and any other information, and hereby
                        declares their consent to the processing of such personal data and
                        information by the Administration, their transfer for processing to other
                        Users and/or third parties acting on behalf of the Administration.
                    </p>
                    <p className="text-gray-700">
                        1.7. The processing of personal data is any action or set of actions, such
                        as collection, registration, accumulation, storage, adaptation,
                        modification, renewal, use and distribution (distribution, sale, transfer,
                        including abroad) and destruction of personal data, including with the use
                        of information (automated) systems.
                    </p>
                    <p className="text-gray-700">
                        1.8. The purposes of processing personal data are, among other things:
                    </p>
                    <div className="pl-6 space-y-2">
                        <p className="text-gray-700">
                            1.8.1. obtaining statistical and analytical data to improve the
                            functioning of the Service, its services and services;
                        </p>
                        <p className="text-gray-700">
                            1.8.2. expanding the range of services provided;
                        </p>
                        <p className="text-gray-700">
                            1.8.3. receiving information (notification of new opportunities,
                            promotions and other news) or advertising messages from the Service or
                            third parties;
                        </p>
                        <p className="text-gray-700">
                            1.8.4. preventing or stopping illegal or unauthorized actions of Users
                            or third parties;
                        </p>
                        <p className="text-gray-700">
                            1.8.5. ensuring compliance with the requirements of applicable law.
                        </p>
                    </div>
                    <p className="text-gray-700">
                        1.9. The Service collects the following information about Users:
                    </p>
                    <div className="pl-6 space-y-4">
                        <p className="text-gray-700">
                            1.9.1. personal (private) information that the User enters, displays or
                            otherwise discloses to the Administration when using the Service. Such
                            information may include, but is not limited to, the User's first and
                            last name (title), email address and password, telephone number, User's
                            location, and address. If the User logs in through a social network
                            profile, the Service may also collect information posted in the profile
                            of such social network. The User is responsible for the information
                            provided by him/her, while the Service provides a channel for
                            disseminating and publishing the User's information on the Internet.
                        </p>
                        <p className="text-gray-700">
                            1.9.2. technical information automatically collected by the Service
                            software during a visit.
                        </p>
                    </div>
                    <p className="text-gray-700">
                        1.10. The Service and the Administration do not collect or process data on
                        racial or ethnic origin, political, religious and ideological beliefs,
                        membership in political parties and trade unions, criminal convictions, as
                        well as data concerning health, sex life, biometric or genetic data.
                    </p>
                    <p className="text-gray-700">
                        1.11. The Service and the Administration do not transfer any personal or
                        other data provided by Users to third parties not related to the Service,
                        except in cases where the User has given such permission, as well as in
                        cases provided for by the User Agreement or legislation.
                    </p>
                    <p className="text-gray-700">
                        1.12. The Service and the Administration in some cases may transfer some
                        data to persons who cooperate with the Service or are related to the
                        Administration.
                    </p>
                    <p className="text-gray-700">
                        1.13. The Administration does not sell or lease information and personal
                        data provided by Users in the process of using the Service.
                    </p>
                    <p className="text-gray-700">
                        1.14. In order to facilitate interaction between Users, the Services imply
                        limited access to the contact information of other Users. The right to use
                        information provided by other Users is limited by the User Agreement.
                    </p>
                    <p className="text-gray-700">
                        1.15. The User of the Service undertakes not to use the data provided by
                        another User without the written permission of such User or without
                        confirmation in any other way of the right to use such information. All
                        information received by the User about other Users in connection with the
                        use of the Service may only be used to make and execute transactions in
                        relation to Goods. Thus, the User is not allowed to use the e-mail address,
                        as well as the telephone number of another User for the purposes of direct
                        mailing or other distribution of unsolicited electronic messages, as well as
                        for illegal actions or actions committed without the knowledge and consent
                        of another User.
                    </p>
                    <p className="text-gray-700">
                        1.16. The User of the Service has the ability to partially change, delete or
                        otherwise edit personal and other data transmitted by him/her during the use
                        of the Service at any time.
                    </p>
                    <p className="text-gray-700">
                        1.17. The User is responsible for the accuracy and correctness of any
                        information and data specified by him/her.
                    </p>
                    <p className="text-gray-700">
                        1.18. If the User has logged in, registered and uses the Service using the
                        OpenID service, the User can configure the procedure for transferring and
                        using his/her data in the settings of such service.
                    </p>
                    <p className="text-gray-700">
                        1.19. The Service and the Administration take all reasonable measures to
                        protect the User's personal data from unauthorized access by third parties.
                    </p>
                    <p className="text-gray-700">
                        1.20. All personal data collected and processed by the Service are stored on
                        one or more secure servers that cannot be accessed outside the corporate
                        network. All employees of the Administration who perform functions with
                        access to and use of personal and other information of Users have signed an
                        agreement on non-disclosure of information about Users to third parties.
                    </p>
                    <p className="text-gray-700">
                        1.21. The User may request the deletion of their personal data from the
                        Service. Upon such a request, we will delete all personal data collected
                        about them and will no longer be able to guarantee access to the Service.
                    </p>
                    <p className="text-gray-700">
                        To delete personal data about the User, please contact darxx@darxx.az.
                    </p>
                </div>
            </section>

            {/* Section 2 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    2. Cookies, Web Beacons, and Similar Technologies
                </h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        2.1. The Service may use cookies, web beacons, and other similar
                        technologies to store information. These files are used to facilitate the
                        use of the website and its applications, to improve the quality of the
                        Service (including security), and for advertising purposes.
                    </p>
                    <p className="text-gray-700">
                        2.2. Any information received by the Service from the User, as well as the
                        placement of cookies on the User's browser, is carried out through
                        notification and with the consent of the User. By continuing to use the
                        Service, the User gives permission for the Service to store cookies on the
                        User's browser.
                    </p>
                    <p className="text-gray-700">
                        2.3. The Service uses cookies and similar technologies that remain on the
                        User's device during the activity of the User's browser and cookies, as well
                        as other similar technologies that remain on the User's device for a longer
                        period. The User has the right to block, delete or disable such cookies and
                        similar technologies if the User's device allows it.
                    </p>
                    <div className="pl-6 space-y-4">
                        <p className="text-gray-700">
                            2.3.1. Cookies – in computer terminology, a concept used to describe
                            information in the form of text or binary data received from the
                            Service, which is stored by the User, i.e. in the browser, and then sent
                            to the Service if the User of the Service revisits it. Thus, the Service
                            notes the User's browser upon visiting. Cookies facilitate the use of
                            the Service by recording the data necessary for logging in and
                            collecting statistics. Cookies do not contain personal data.
                        </p>
                        <p className="text-gray-700">
                            2.3.2. Web beacons are small graphic images (also known as "pixel
                            markers" or "Network beacons") that may be included on the Service and
                            its services, applications, messaging, and tools that typically work in
                            conjunction with cookies to identify the User.
                        </p>
                        <p className="text-gray-700">
                            2.3.3. Similar technologies are technologies that store information in
                            the browser or device using local shared objects or local storage, such
                            as "flash cookies", "HTML 5 cookies", and other web application software
                            methods. These technologies may work in all of the User's browsers, and
                            in some cases may not be fully controlled by the browser and may require
                            control directly through the applications or devices installed by the
                            User.
                        </p>
                    </div>
                    <p className="text-gray-700">
                        2.4. The Administration takes all security measures to prevent unauthorized
                        access to cookies and similar technologies. The User undertakes to take
                        similar security measures. The Administration guarantees that only the
                        Administration and/or authorized service providers of the Service have
                        access to cookie data.
                    </p>
                    <p className="text-gray-700">
                        2.5. Service providers are companies that help with various aspects of the
                        Service. The Administration uses some authorized service providers to
                        provide the User with the relevant services of the Service, as well as other
                        purposes directly related to the activities of the Service. Such service
                        providers may also place cookies on the User's device through the Service
                        (third-party cookies). They may also collect other information, such as an
                        IP address or other identifiers.
                    </p>
                    <p className="text-gray-700">
                        2.6. Any information that the Service collects and stores through the use of
                        the technologies specified above is used with the consent of the User.
                    </p>
                    <p className="text-gray-700">
                        2.7. The User can manage cookies in the browser or device settings. To opt
                        out of the collection and storage of information, you must check the box in
                        the "Do not save cookies" section in the browser settings, and click the
                        "Clear cookies" button.
                    </p>
                    <p className="text-gray-700">
                        2.8. Technical information contained in the system, such as IP addresses, is
                        used by the Service to service network equipment, as well as to summarize
                        statistical and other information.
                    </p>
                    <p className="text-gray-700">
                        2.9. The Service saves the User's last access data to the system in order to
                        ensure high quality of the services provided, adapted to the individual
                        needs and interests of the User.
                    </p>
                </div>
            </section>

            {/* Section 3 */}
            <section className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    3. Making Changes to the Privacy Policy
                </h2>
                <div className="space-y-4">
                    <p className="text-gray-700">
                        3.1. The Administration may make changes, delete or update the rules of the
                        Privacy Policy.
                    </p>
                    <p className="text-gray-700">
                        3.2. If the User does not agree with the changes made, he is obliged to stop
                        using the Service. If the User continues to use the Service, he agrees and
                        accepts all changes and the new version of the Privacy Policy as a whole.
                    </p>
                </div>
            </section>
        </div>
    );
};
