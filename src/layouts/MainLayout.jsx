import { Outlet, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Navbar from '../components/Navbar/Navbar';
import PageTitle from '../components/PageTitle/PageTitle';

const pageTitles = {
  '/': 'welcome',
  '/about': 'about',
  '/projects': 'projects',
  '/thoughts': 'thoughts',
  '/contact': 'contact',
};

function MainLayout() {
  const location = useLocation();
  const { t } = useTranslation();

  const basePath = "/" + location.pathname.split("/")[1];
  const key = pageTitles[basePath];
  const title = key ? t(key) : "";

  return (
    <>
      <Navbar />
      <PageTitle title={title} />
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default MainLayout;