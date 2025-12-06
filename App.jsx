import { createBrowserRouter, RouterProvider } from "react-router";
import  { AppLayout } from "./components/AppLayout";
import { Home } from "../src/pages/Home"
import { Courses } from "../src/pages/Courses"
import { Course_Details } from "../src/pages/Course_Details"
import { Lesson } from "../src/pages/Lesson"
import { Dashboard } from "../src/pages/Dashboard"
import { Log_in } from "../src/pages/Log_in"
import { Sign_up } from "../src/pages/Sign_up"
import { ErrorPage } from "./ErrorPages/ErrorPage";
const App=()=>{
  const router=createBrowserRouter([
    {
      path:"/",
      element:<AppLayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
          path:"/",
          element:<Home/>
        },
        {
          path:"/courses",
          element:<Courses/>
        },
//  {
//           path:"/course-details",
//           element:<Course_Details/>
//         },
         {
          path:"/course-details/:id",
          element:<Course_Details/>
        },
        
        //         {
        //   path:"/lesson",
        //   element:<Lesson/>
        // },
                        {
          path:"/lesson/:id",
          element:<Lesson/>
        },
                {
          path:"/dashboard",
          element:<Dashboard/>
        },
         {
          path:"/log-in",
          element:<Log_in/>
        },
                {
          path:"/sign-up",
          element:<Sign_up/>
        }
      ]
    }
  ])
  return (
    <>
    <RouterProvider router={router}></RouterProvider>
    </>
  )
}
export default App;