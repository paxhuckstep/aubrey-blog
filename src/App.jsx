import { useState } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import BlogsPreviews from "./components/BlogsPreviews/BlogsPreviews";
import { blogsData } from "./constants";

function App() {
  return (
    <div className="app">
      <Header />
      <BlogsPreviews blogsData={blogsData} />
    </div>
  );
}

export default App;
