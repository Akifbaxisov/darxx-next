import { Navigate, createBrowserRouter } from 'react-router-dom';
import Root from '@/layout/root';
import { ComponentType, ReactNode, Suspense, lazy } from 'react';
import AdvertListingPage from '@/pages/adverts';
import HomePage from '@/pages/home';

import { paths } from '@/lib/constants/paths';
import AuthGuard from '@/layout/auth-guard';
import { LoadingOverlay } from '@/components/common/loading-overlay';
import { redirectUrls } from '@/layout/advert-form/constants';
// Lazy load the pages
const AdvertPage = lazy(() => import('@/pages/advert'));
const CreateAdvertPage = lazy(() => import('@/app/advert-create/page'));
const UpdateAdvertPage = lazy(() => import('@/app/advert-update/[id]/page'));
const AgenciesPage = lazy(() => import('@/app/agencies'));
const AgencyPage = lazy(() => import('@/app/agency/[id]/page'));
const CabinetMainPage = lazy(() => import('@/pages/cabinet/main/page'));
const CabinetProfilePage = lazy(() => import('@/pages/cabinet/profile/page'));
const CabinetAdvertPage = lazy(() => import('@/pages/cabinet/advert/page'));
const CabinetBookmarkPage = lazy(() => import('@/pages/cabinet/bookmark/page'));
const CabinetPlanPage = lazy(() => import('@/pages/cabinet/plan/page'));
const ResidentialComplexPage = lazy(() => import('@/app/residential-complex/[id]/page'));
const ResidentialComplexesPage = lazy(() => import('@/app/residential-complexes/page'));
const NewsPage = lazy(() => import('@/app/news/page'));
const NewsDetailPage = lazy(() => import('@/app/news-detail/[id]/page'));
const BookmarksPage = lazy(() => import('@/app/bookmarks/page'));
const NotFoundPage = lazy(() => import('@/app/not-found/page'));
const AdvertPrintPage = lazy(() => import('@/app/advert-print/[id]/page'));
const UserAgreementPage = lazy(() => import('@/app/user-agreement/page'));
const AdvertRulesPage = lazy(() => import('@/app/advert-rules/page'));
const UserAgreementExtraPage = lazy(() => import('@/app/user-agreement-extra/page'));

const Loading = () => <LoadingOverlay fullScreen />;

type TRoute = {
    path: string;
    redirect?: string;
    element?: ComponentType;
    showFooter: boolean;
    showHeader: boolean;
    hasSuspense: boolean;
    requireAuth: boolean;
};

const routes: TRoute[] = [
    {
        path: paths.home,
        element: HomePage,
        showFooter: true,
        showHeader: true,
        hasSuspense: false,
        requireAuth: false,
    },
    {
        path: paths.advert.list,
        element: AdvertListingPage,
        showFooter: true,
        showHeader: true,
        hasSuspense: false,
        requireAuth: false,
    },
    {
        path: paths.advert.print(),
        element: AdvertPrintPage,
        showFooter: false,
        showHeader: false,
        hasSuspense: true,
        requireAuth: false,
    },
    {
        path: paths.cabinet.main,
        element: CabinetMainPage,
        showFooter: true,
        showHeader: true,
        hasSuspense: true,
        requireAuth: true,
    },
    {
        path: paths.cabinet.profile,
        element: CabinetProfilePage,
        showFooter: true,
        showHeader: true,
        hasSuspense: true,
        requireAuth: true,
    },
    {
        path: paths.cabinet.advert,
        element: CabinetAdvertPage,
        showFooter: true,
        showHeader: true,
        hasSuspense: true,
        requireAuth: true,
    },
    {
        path: paths.cabinet.bookmark,
        element: CabinetBookmarkPage,
        showFooter: true,
        showHeader: true,
        hasSuspense: true,
        requireAuth: true,
    },
    {
        path: paths.cabinet.plan,
        element: CabinetPlanPage,
        showFooter: true,
        showHeader: true,
        hasSuspense: true,
        requireAuth: true,
    },
    {
        path: paths.advert.create,
        element: CreateAdvertPage,
        showFooter: true,
        showHeader: true,
        hasSuspense: true,
        requireAuth: false,
    },
    {
        path: paths.advert.update(),
        element: UpdateAdvertPage,
        showFooter: true,
        showHeader: true,
        hasSuspense: true,
        requireAuth: false,
    },
    {
        path: paths.advert.view(),
        element: AdvertPage,
        showFooter: true,
        showHeader: true,
        hasSuspense: true,
        requireAuth: false,
    },
    {
        path: paths.agencies.list,
        element: AgenciesPage,
        showFooter: true,
        showHeader: true,
        hasSuspense: true,
        requireAuth: false,
    },
    {
        path: paths.agencies.view(),
        element: AgencyPage,
        showFooter: true,
        showHeader: true,
        hasSuspense: true,
        requireAuth: false,
    },
    {
        path: paths.residentialComplexes.list,
        element: ResidentialComplexesPage,
        showFooter: true,
        showHeader: true,
        hasSuspense: true,
        requireAuth: false,
    },
    {
        path: paths.news.list,
        element: NewsPage,
        showFooter: true,
        showHeader: true,
        hasSuspense: true,
        requireAuth: false,
    },
    {
        path: paths.news.view(),
        element: NewsDetailPage,
        showFooter: true,
        showHeader: true,
        hasSuspense: true,
        requireAuth: false,
    },
    {
        path: paths.residentialComplexes.view(),
        element: ResidentialComplexPage,
        showFooter: true,
        showHeader: true,
        hasSuspense: true,
        requireAuth: false,
    },
    {
        path: paths.notFound,
        element: NotFoundPage,
        showFooter: true,
        showHeader: true,
        hasSuspense: true,
        requireAuth: false,
    },
    {
        path: paths.bookmarks,
        element: BookmarksPage,
        showFooter: true,
        showHeader: true,
        hasSuspense: true,
        requireAuth: false,
    },
    {
        path: paths.userAgreement,
        element: UserAgreementPage,
        showFooter: true,
        showHeader: true,
        hasSuspense: true,
        requireAuth: false,
    },
    {
        path: paths.advertRules,
        element: AdvertRulesPage,
        showFooter: true,
        showHeader: true,
        hasSuspense: true,
        requireAuth: false,
    },
    {
        path: paths.userAggrementExtra,
        element: UserAgreementExtraPage,
        showFooter: true,
        showHeader: true,
        hasSuspense: true,
        requireAuth: false,
    },
    ...redirectUrls.map((redirect) => ({
        path: redirect.from,
        redirect: redirect.to,
        showFooter: false,
        showHeader: false,
        hasSuspense: false,
        requireAuth: false,
    })),
];

const wrapWithRoot = (
    Component: ComponentType,
    showFooter: boolean,
    showHeader: boolean,
    hasSuspense: boolean,
    requireAuth: boolean,
): ReactNode => {
    const content = hasSuspense ? (
        <Suspense fallback={<Loading />}>
            <Component />
        </Suspense>
    ) : (
        <Component />
    );

    return (
        <AuthGuard requireAuth={requireAuth}>
            <Root showFooter={showFooter} showHeader={showHeader}>
                {content}
            </Root>
        </AuthGuard>
    );
};

export const router = createBrowserRouter(
    routes.map(({ path, redirect, element, showFooter, showHeader, hasSuspense, requireAuth }) => {
        if (redirect) {
            return {
                path,
                element: <Navigate to={redirect} replace />,
            };
        }
        if (!element) {
            return {
                path,
                element: <Navigate to={paths.notFound} replace />,
            };
        }
        return {
            path,
            element: wrapWithRoot(element, showFooter, showHeader, hasSuspense, requireAuth),
        };
    }),
);
