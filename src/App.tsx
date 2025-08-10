import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router";
import Layout from "./components/Layout";
import BasicForm from "./components/forms/BasicForm";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<BasicForm />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
