import { useState } from "react";
import "./App.css";
import Counter from "./Component/Counter";
import PostCard from "./Component/PostCard";

function App() {
  return (
    <div className="parent">
      <Counter />
      <PostCard />
    </div>
  );
}

export default App;
