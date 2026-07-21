import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import AlertMonitor from "./AlertMonitor";

function Layout({ children }) {
  return (
    <>
      <AlertMonitor />
      <Navbar />

      <div className="d-flex">
        <Sidebar />

        <div className="container-fluid p-4">
          {children}
        </div>
      </div>
    </>
  );
}

export default Layout;