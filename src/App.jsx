import React, { useState } from "react";
import Header from "./components/Header";
import Weather from "./components/Weather";
import Footer from "./components/Footer";
import SearchForm from "./components/SearchForm";

function App() {
  const [searchQuery, setSearchQuery] = useState("Nigeria");
  const [loading, setLoading] = useState(false);

  return (
    <div className="main-wrapper">
      <div className="app-container">
        <Header />
        <main className="main-content-wrapper">
          <SearchForm onSearch={setSearchQuery} loading={loading} />
          <Weather searchQuery={searchQuery} onLoadingChange={setLoading} />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
