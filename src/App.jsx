import { useState } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import BlogsPreview from "./components/BlogsPreview/BlogsPreview";
import { blogsData } from "./constants";

function App() {
  return (
    <div className="app">
      <Header />
      <BlogsPreview blogsData={blogsData} />
    </div>
  );
}

export default App;
