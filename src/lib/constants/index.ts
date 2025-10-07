export const PASSWORD_REGEX = new RegExp(
    /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
);
export const PHONE_NUMBER_REGEX = new RegExp(
    /\+(9[976]\d|8[987530]\d|6[987]\d|5[90]\d|42\d|3[875]\d|2[98654321]\d|9[8543210]|8[6421]|6[6543210]|5[87654321]|4[987654310]|3[9643210]|2[70]|7|1)\d{1,14}$/,
);

export const FILTER_OPTIONS = {
    checkboxItems: [
        {
            value: 'bir-olmasin',
            label: 'Bir olmasın',
        },
        {
            value: 'axrinci-olmasin',
            label: 'Axrıncı olmasın',
        },
        {
            value: 'yalniz-en-ust',
            label: 'Yalnız ən üst',
        },
        {
            value: 'temirli',
            label: 'Təmirli',
        },
        {
            value: 'cixaris-var',
            label: 'Çıxarış var',
        },
        {
            value: 'ipoteka',
            label: 'İpoteka',
        },
    ],
    category: [
        {
            value: 'rent',
            label: 'Kirayə',
        },
        {
            value: 'sale',
            label: 'Satış',
        },
    ],
};

export const USER_TYPES = [
    { value: 'agent', label: 'Aqentlik' },
    { value: 'user', label: 'Mülkiyyətçi' },
];

export const DEFAULT_PAGINATION_DATA = { pageNumber: 1, pageSize: 12, isPaginated: true };
