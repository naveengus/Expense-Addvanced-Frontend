import Login from "../components/Login";
import SignUp from "../components/SignUp";
import ProtectedRoute from "./ProductedRoute";
import SideBar from "../components/SideBar";
import Dashboard from "../pages/Dashboard";
import AddClient from "../pages/AddClient";
import AddIncome from "../pages/AddIncome";
import AddExpence from "../pages/AddExpence";
export default [
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/Signup",
    element: <SignUp />,
  },
  {
    path: "/Dashboard",
    element: (
      <>
        {/* <ProtectedRoute> */}
        <SideBar />
        <div style={{ marginLeft: "250px", padding: "20px" }}>
          <Dashboard />
        </div>{" "}
        {/* </ProtectedRoute> */}
      </>
    ),
  },
  {
    path: "/AddClient",
    element: (
      <>
        <SideBar />
        <div style={{ marginLeft: "250px", padding: "20px" }}>
          <AddClient />
        </div>
      </>
    ),
  },
  {
    path: "/AddIncome",
    element: (
      <>
        <SideBar />
        <div style={{ marginLeft: "250px", padding: "20px" }}>
          <AddIncome />
        </div>
      </>
    ),
  },
  {
    path: "/AddExpence",
    element: (
      <>
        <SideBar />
        <div style={{ marginLeft: "250px", padding: "20px" }}>
          <AddExpence />
        </div>
      </>
    ),
  },
];
