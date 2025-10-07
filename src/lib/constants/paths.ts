export const paths = {
    home: '/',
    login: '/login',
    cabinet: {
        main: '/cabinet',
        profile: '/cabinet/profile',
        agency: '/cabinet/agency',
        advert: '/cabinet/advert',
        bookmark: '/cabinet/bookmark',
        plan: '/cabinet/plan',
    },
    advert: {
        list: '/adverts',
        create: '/advert/create',
        update: (id = ':id') => `/advert/update/${id}`,
        view: (id = ':id') => `/advert/${id}`,
        print: (id = ':id') => `/advert/print/${id}`,
    },
    agencies: { list: '/agencies', view: (id = ':id') => `/agency/${id}` },
    residentialComplexes: {
        list: '/residential-complexes',
        view: (id = ':id') => `/residential-complexes/${id}`,
    },
    news: {
        list: '/news',
        view: (id = ':id') => `/news/${id}`,
    },
    terms: '/terms-and-conditions',
    bookmarks: '/bookmarks',
    notFound: '*',
    userAgreement: '/user-agreement',
    advertRules: '/advert-rules',
    userAggrementExtra: '/user-agreement/extra',
};
