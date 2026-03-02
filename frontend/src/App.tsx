import { createRouter, RouterProvider, createRootRoute, createRoute, Outlet } from '@tanstack/react-router';
import Layout from './components/Layout';
import Home from './pages/Home';
import Camera from './pages/Camera';
import Upload from './pages/Upload';
import Results from './pages/Results';
import History from './pages/History';
import type { DetectionRecord } from './backend';

const rootRoute = createRootRoute({
    component: () => (
        <Layout>
            <Outlet />
        </Layout>
    ),
});

const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: Home,
});

const cameraRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/camera',
    component: Camera,
});

const uploadRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/upload',
    component: Upload,
});

const resultsRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/results',
    component: Results,
});

const historyRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/history',
    component: History,
});

const routeTree = rootRoute.addChildren([
    indexRoute,
    cameraRoute,
    uploadRoute,
    resultsRoute,
    historyRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router;
    }
    interface HistoryState {
        result?: DetectionRecord;
        imageUrl?: string | null;
    }
}

export default function App() {
    return <RouterProvider router={router} />;
}
