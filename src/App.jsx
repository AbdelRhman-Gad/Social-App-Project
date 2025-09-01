import React from "react";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import Layout from "./Components/Layout/Layout";
import Register from "./Pages/Register/Register";
import Login from "./Pages/Login/Login";
import NotFound from "./Pages/NotFound/NotFound";
import Home from "./Pages/Home/Home";
import { Toaster } from "react-hot-toast";
import PostDetails from "./Pages/PostDetails/PostDetails";
import { UserContextProvider } from "./Context/UserContext";
import Profile from "./Pages/Profile/Profile";
import EditProfile from "./Pages/EditProfile/EditProfile";
import { ProtectedRouting } from "./ProtectedRouting/ProtectedRouting";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
function App() {
  let Routes = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: (
            <ProtectedRouting>
              <Home />{" "}
            </ProtectedRouting>
          ),
        },
        { path: "login", element: <Login /> },
        { path: "register", element: <Register /> },
        {
          path: "profile",
          element: (
            <ProtectedRouting>
              <Profile />{" "}
            </ProtectedRouting>
          ),
        },
        {
          path: "editprofile",
          element: (
            <ProtectedRouting>
              <EditProfile />{" "}
            </ProtectedRouting>
          ),
        },
        {
          path: "postdetails/:postId",
          element: (
            <ProtectedRouting>
              <PostDetails />{" "}
            </ProtectedRouting>
          ),
        },
        { path: "*", element: <NotFound /> },
      ],
    },
  ]);
  let queryClient = new QueryClient();
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <UserContextProvider>
          <RouterProvider router={Routes} />
          <Toaster />
        </UserContextProvider>
        <ReactQueryDevtools />
      </QueryClientProvider>
    </>
  );
}

export default App;
