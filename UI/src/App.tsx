import { useNavigate } from "react-router-dom";
import WelcomePage from "./Components/WelcomePage";
import { userInfo } from "./Services/Tokeservices";
import { useEffect } from "react";


function App() {

  const navigate = useNavigate()
  useEffect(() => {


    const test = () => {
      let user_role = JSON.parse(userInfo)?.Role;

      // 
      // alert(user_role)


      if (user_role == "user" || user_role == "User") {
        return navigate("/explore/home")
      }
      else if (user_role === "Admin" || user_role === "admin") {
        console.log('redirect to /admin.dashboard')
        return navigate("/admin/Dashboard")
      }
      else {
        return navigate("/admin/Dashboard")

      }
    }
    test()
  }, [userInfo])

  return (


    <>
      <WelcomePage></WelcomePage>

    </>
  )
}

export default App