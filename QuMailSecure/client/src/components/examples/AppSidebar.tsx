import AppSidebar from '../AppSidebar';

export default function AppSidebarExample() {
  const handleNavigate = (path: string) => {
    console.log('Navigate to:', path);
  };

  return (
    <div className="h-screen">
      <AppSidebar activeRoute="/inbox" onNavigate={handleNavigate} />
    </div>
  );
}