import {createBrowserRouter, RouterProvider,Navigate} from "react-router-dom";
import Login from "./features/auth/pages/Login.jsx";
import Register from "./features/auth/pages/Register.jsx";
import Protected from "./features/auth/component/Protected.jsx";

import InterviewFormUI from "./features/interview/pages/interview.jsx";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
        path: "/",
        element: (
            <Protected>
                <InterviewFormUI />
            </Protected>
        ),
    },
  {
    path:"/interview",
    element: <Navigate to="/" replace />,
  },
  {
    path: "/index.html",
    element: <Navigate to="/login" replace />,
},
{
    path: "*",
    element: <Navigate to="/login" replace />,
}
]);

export default router;