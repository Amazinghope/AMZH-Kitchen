import { loginUser } from "../redux/slices/loginSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { useState, useEffect } from "react";
import { Loader, LockIcon, MailIcon  } from "lucide-react";
import Header from "../components/reuseables/Header";


const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error, tempToken } = useSelector((state) => state.login);

  const [loginCredentials, setloginCredentials] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setloginCredentials((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setloginCredentials({
      email: "",
      password: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(loginUser(loginCredentials));
  };

 useEffect(() => {
    if (tempToken) {
      toast.success("Redirecting...");
      resetForm();
      const timer = setTimeout(() => {
        navigate("/verify-otp");
      }, 3000);
      return () => clearTimeout(timer);
    }

    if (error) {
      toast.error(error);
    }
  }, [error, tempToken, navigate]);

  return (
    <>
      <Header />
      <div className="border-2 w-[40%] mt-10 mx-auto p-4">
        <ToastContainer />
        <h1 className="text-xl font-bold mb-2">Welcome Back</h1>
        <form onSubmit={handleSubmit}>
          <p className="font-bold mx-2">
            {" "}
            Email <span className="text-red-600">*</span>
          </p>

          <div className="relative">
            <input
              className="border-2 m-2 w-[90%] py-2 px-10"
              type="email"
              name="email"
              placeholder="Enter Email"
              required
             value={loginCredentials.email}
             onChange={handleChange}

            />
            <MailIcon className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-500" />
          </div>

          <p className="font-bold mx-2">
            {" "}
            Password <span className="text-red-600">*</span>
          </p>

          <div className="relative">
            <input
              className="border-2 m-2 w-[90%] py-2 px-10  "
              type="password"
              name="password"
              placeholder=" Password"
              required
               value={loginCredentials.password}
                onChange={handleChange}

            />
            <LockIcon className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-500" />
          </div>

          <div className="flex gap-60">
            <span className="flex">
              {" "}
              <input
                type="checkbox"
                className="border-2 m-3 text-amber-600"
                
                />{" "}
              <p className="font-bold mt-1">Remember Me</p>
            </span>
            <p className="font-bold mt-1 text-amber-600 hover:border-b-4">
              Forgot Password?
            </p>
          </div>
          <button
            className="border-2 m-2 hover:bg-amber-600 w-[90%] p-2 bg-blue-600 text-white font-bold rounded-full"
            type="submit"
            disabled={loading}
          >
            
            {loading ? <Loader className="animate-spin mx-auto" /> : "Log in"}
          </button>
          <p className="text-center">Or</p>

          <button
            className="border-2 m-2 w-[90%] p-2 bg-purple-600 text-white"
          type="submit"
          disabled={loading}
          >
            {/* <FaGoogle/> */}
            Log in with Google
            {loading ? <Loader className="animate-spin mx-auto" /> : "Login"}
          </button>

          <p className="m-3 text-center">
            Don't have an account?{" "}
            <span className="font-bold mt-1 text-amber-600 hover:border-b-4">
              <Link to="/register"> Register now</Link>
            </span>
          </p>
        </form>{" "}
        {/* <form onSubmit={handleSubmit}>
        <h6>Login</h6>
        <p>Log in to your dashboard</p>
           <input
          className="border-2 m-2 w-[90%] p-2"
          type="email"
          name="email"
          placeholder="Enter Email"
          required
          value={loginCredentials.email}
          onChange={handleChange}
          
        />
        <input
          className="border-2 m-2 w-[90%] p-2"
          type="password"
          name="password"
          placeholder=" Password"
          required
          value={loginCredentials.password}
          onChange={handleChange}
          
          
        />
                <button
          className="border-2 m-2 w-[90%] p-2 bg-purple-600 text-white"
          type="submit"
          disabled={loading}
        >
          {loading ? <Loader className="animate-spin mx-auto" /> : "Login"}
        </button>
      </form>     */}
      </div>
    </>
  );
};

export default Login;


// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { useState, useEffect } from "react";
// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import { Loader } from "lucide-react";
// import Header from "../components/reusables/Header";
// import { loginUser } from "../redux/slices/loginSlice";

// function Login() {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const { loading, error, tempToken } = useSelector((state) => state.login);

//   const [credentials, setCredentials] = useState({
//     email: "",
//     password: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setCredentials((prev) => ({ ...prev, [name]: value }));
//   };

//   const resetForm = () => {
//     setCredentials({
//       email: "",
//       password: "",
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     dispatch(loginUser(credentials));
//   };

//   useEffect(() => {
//     if (tempToken) {
//       toast.success("Redirecting...");
//       resetForm();
//       const timer = setTimeout(() => {
//         navigate("/verify-otp");
//       }, 3000);
//       return () => clearTimeout(timer);
//     }

//     if (error) {
//       toast.error(error);
//     }
//   }, [error, tempToken, navigate]);

//   return (
//     <>
//       <Header />
//       <div className="border-2 w-[90%] sm:w-[40%] mt-10 mx-auto p-4 rounded shadow">
//         <ToastContainer />
//         <h1 className="text-xl font-bold mb-2">Login</h1>
//         <p className="mb-4 text-gray-600">Login to your Dashboard</p>

//         <form onSubmit={handleSubmit}>
//           <input
//             className="border-2 m-2 w-[90%] p-2 rounded"
//             type="email"
//             name="email"
//             placeholder="Enter Email"
//             required
//             value={credentials.email}
//             onChange={handleChange}
//           />
//           <input
//             className="border-2 m-2 w-[90%] p-2 rounded"
//             type="password"
//             name="password"
//             placeholder="Enter Password"
//             required
//             value={credentials.password}
//             onChange={handleChange}
//           />
//           <button
//             className="border-2 m-2 w-[90%] p-2 bg-purple-600 text-white rounded"
//             type="submit"
//             disabled={loading}
//           >
//             {loading ? <Loader className="animate-spin mx-auto" /> : "Login"}
//           </button>
//         </form>
//       </div>
//     </>
//   );
// }

// export default Login;

