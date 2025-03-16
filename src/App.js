import React, { useContext, useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Main from "./components/Main";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
// import ContactUs from "./components/ContactUs";
import Error from "./components/Error";
import FoodMenus from "./components/FoodMenus";
import ClassFile from "./components/ClassFile";
import FunctionalFile from "./components/FunctionalFile";
import ClassFetchApi from "./components/ClassFetchApi";
import Product from "./components/Product";
import { lazy, Suspense } from "react";
import UserContext from "./utilities/UserContext";
import { Provider } from "react-redux";
import store from "./utilities/store";
import Cart from "./components/Cart";

// Basics of React JS
/*
// Single Structure
// const heading = React.createElement("h1", {class: "heading"}, "Hello This is React JS Touts");
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);

// Structuring of MultiLine
// |- <div id="parent">
// |---  <div id="child">
// |------  <h1 id="heading"></h1>
// |---  </div>
// |- </div>

// const parent = React.createElement("div", { id: "parent" }, [
//   React.createElement("div", { id: "child" }, [
//     React.createElement(
//       "h1",
//       { className: "heading" },
//       "Hello This is multiline Structure of ReactJS Heading 2"
//     ),
//     React.createElement(
//       "h2",
//       { className: "heading" },
//       "Hello This is multiline Structure of ReactJS Heading 2"
//     ),
//   ]),
//   React.createElement("div", { id: "child2" }, [
//     React.createElement(
//       "h1",
//       { className: "heading" },
//       "Hello This is multiline Structure of ReactJS Heading 2"
//     ),
//     React.createElement(
//       "h2",
//       { className: "heading" },
//       "Hello This is multiline Structure of ReactJS Heading 2"
//     ),
//   ]),
// ]); 

// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(parent);


// JSX

// const jsxHeading = <h1>This is JSX</h1>

// const root = ReactDOM.createRoot(document.getElementById('root'));

// root.render(jsxHeading);


// React Components

  // Functional based components
  // Class based components


// Function Base Components without arrow function


// const Heading = function () {
//   return <h1> Hello This is heading of without arrow function! </h1>;
// };

// const Sample = function () {
//   return (
//     <div className="container">
//       <Heading />
//       <h1> This Is Function base components without arrow function...</h1>
//     </div>
//   );
// };


// Function Base Components

// const Heading = () => (
//   <h1> Hello This is heading! </h1>
// )

// const Sample = () => (
//   <div className="container">
//     <Heading />
//     <h1> This Is Function base components...</h1>
//   </div>
// );

*/

//Project 1: Simple Food App

const ContactUs = lazy(() => import("./components/ContactUs"));

const AppLayout = () => {
  const [userName, setUserName] = useState();

  useEffect(() => {
    const Name = {
      userName: "USER",
    };

    setUserName(Name.userName);
  }, []);

  return (
    <Provider store={store}>
      <UserContext.Provider value={{ user: userName, setUserName }}>
        <div className="app">
          <Header />
          <div className="main-content">
            <Outlet />
          </div>
          <Footer />
        </div>
      </UserContext.Provider>
    </Provider>
  );
};

const AppRouting = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Main />,
      },
      {
        path: "/foods/:foodConf",
        element: <FoodMenus />,
      },
      {
        path: "/Cart",
        element: <Cart />,
      },
      {
        path: "/Product",
        element: <Product />,
      },
      {
        path: "/Contact-Us",
        element: (
          <Suspense fallback={<h1>Loading</h1>}>
            <ContactUs />
          </Suspense>
        ),
      },
      {
        path: "/Class",
        element: <ClassFile name="Class Based Component" />,
      },
      {
        path: "/ClassApi",
        element: <ClassFetchApi />,
      },
      {
        path: "/Functional",
        element: <FunctionalFile name="Functional Based Component" />,
      },
    ],
    errorElement: <Error />,
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<RouterProvider router={AppRouting} />);
