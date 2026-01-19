import Sidebar from './Sidebar';
import Header from './Header';

const MainLayout = ({ children, activeMenu, onMenuChange, title, subtitle }) => {
  return (
    <div className="flex h-screen w-screen bg-gray-50 overflow-hidden">
      <Sidebar activeMenu={activeMenu} onMenuChange={onMenuChange} />
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <Header title={title} subtitle={subtitle} />
        <main className="flex-1 overflow-auto p-6 bg-gray-50">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;