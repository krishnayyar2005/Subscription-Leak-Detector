import { Outlet } from 'react-router-dom';
import TopNav from './TopNav.jsx';

// Layout shell shared by all 6 authenticated app pages; each page renders its own <main>.
export default function AppLayout() {
  return (
    <>
      <TopNav />
      <Outlet />
    </>
  );
}
