
// import Hero from "../components/Hero/Hero";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <>
{/* <Hero /> */}
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default Layout;