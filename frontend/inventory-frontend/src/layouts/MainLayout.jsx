import Sidebar from "../components/Sidebar";

function MainLayout({ children }) {
  return (
    <div className="flex">
      {/* Fixed Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="ml-64 flex-1 p-6 bg-gray-100 min-h-screen">
        {children}
      </div>
    </div>
  );
}

export default MainLayout;
