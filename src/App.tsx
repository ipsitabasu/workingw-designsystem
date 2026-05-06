import { Navigate, Route, Routes } from 'react-router-dom';
import { Content, LeftSidebar, Main, PageLayout, TopNavigation } from '@atlaskit/page-layout';
import AppTopNav from './components/AppTopNav';
import AppSideNav from './components/AppSideNav';
import BoardPage from './routes/BoardPage';
import BacklogPage from './routes/BacklogPage';
import IssuePage from './routes/IssuePage';

export default function App() {
  return (
    <PageLayout>
      <TopNavigation height={60} isFixed={false}>
        <AppTopNav />
      </TopNavigation>
      <Content>
        <LeftSidebar width={240} isFixed={false}>
          <AppSideNav />
        </LeftSidebar>
        <Main>
          <Routes>
            <Route path="/" element={<Navigate to="/board" replace />} />
            <Route path="/board" element={<BoardPage />} />
            <Route path="/backlog" element={<BacklogPage />} />
            <Route path="/issue/:key" element={<IssuePage />} />
          </Routes>
        </Main>
      </Content>
    </PageLayout>
  );
}
