import { Outlet } from "react-router-dom"

const Layout = () => (
  <div className={"max-w-[1440px] mx-auto"}>
    <header>
      <div className={"w-10 h-10 bg-red-500 text-center"}>Logo</div>
    </header>

    <Outlet />

    <footer>

    </footer>
  </div>
)

export default Layout;