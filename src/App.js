// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./Components/Nav/Navbar";
// import Landing from "./Pages/LandingPage";
// import Login from "./Pages/Login";
// import Register from "./Pages/Register/Register";

// function App() {
//   return (
//     <Router>
//       <Navbar />

//       <Routes>
//         <Route path="/" element={<Landing />} />
//         <Route path="/login" element={<Login />} />
//          <Route path="/register" element={<Register />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;













// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./Components/Nav/Navbars"; // تأكد من اسم الملف Navbars أو Navbar حسب اللي عندك
// import Landing from "./Pages/LandingPage";
// import Register from "./Pages/Register/Register";

// function App() {
//   return (
//     <Router>
//       <Navbar />

//       <Routes>
//         {/* الصفحة الرئيسية */}
//         <Route path="/" element={<Landing />} />

//         {/* المسارين دول هيروحوا لنفس الملف (Register.js) وهو هيعرف يفتح انهي تاب لوحده */}
//         <Route path="/login" element={<Register />} />
//         <Route path="/register" element={<Register />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

















// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./Components/Nav/Navbar"; // تم تعديل المسار هنا ليكون Nav/Navbar
// import Landing from "./Pages/LandingPage";
// import Register from "./Pages/Register/Register";

// function App() {
//   return (
//     <Router>
//       <Navbar />

//       <Routes>
//         {/* الصفحة الرئيسية */}
//         <Route path="/" element={<Landing />} />

//         {/* مسار تسجيل الدخول وإنشاء الحساب */}
//         <Route path="/login" element={<Register />} />
//         <Route path="/register" element={<Register />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;













import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./Components/Nav/Navbar";
import Landing from "./Pages/LandingPage";
import Register from "./Pages/Register/Register";

// عملنا Component داخلي هنا عشان نقدر نستخدم useLocation براحة
const AppContent = () => {
  const location = useLocation();
  
  // بنحدد هنا المسارات اللي مش عايزين الـ Navbar يظهر فيها
  const hideNavbarPaths = ["/login", "/register"];
  const shouldHideNavbar = hideNavbarPaths.includes(location.pathname);

  return (
    <>
      {/* الـ Navbar هيظهر فقط لو shouldHideNavbar بـ false */}
      {!shouldHideNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Register />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;