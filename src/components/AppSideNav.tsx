import { useLocation, useNavigate } from 'react-router-dom';
import {
  ButtonItem,
  Header,
  NavigationHeader,
  Section,
  SideNavigation,
} from '@atlaskit/side-navigation';

export default function AppSideNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname.startsWith(path);

  return (
    <SideNavigation label="Project">
      <NavigationHeader>
        <Header description="Mini Jira clone">WorkingW Project</Header>
      </NavigationHeader>
      <Section>
        <ButtonItem
          isSelected={isActive('/board')}
          onClick={() => navigate('/board')}
        >
          Board
        </ButtonItem>
        <ButtonItem
          isSelected={isActive('/backlog')}
          onClick={() => navigate('/backlog')}
        >
          Backlog
        </ButtonItem>
      </Section>
    </SideNavigation>
  );
}
