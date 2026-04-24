import React, { useState, useEffect } from "react";
import "../assets/css/Home.css";
import Footer from "../components/Footer";
import ContactUs from "../components/Contactus";
import Gallery from "./Gallery";

const artworks = [
  {
    id: 1,
    title: "Sunset Bliss",
    price: "$120",
    artist: "Elena Rodriguez",
    image: "https://source.unsplash.com/400x300/?sunset,art,painting",
    category: "Landscape"
  },
  {
    id: 2,
    title: "Abstract Dreams",
    price: "$150",
    artist: "Marcus Chen",
    image: "https://source.unsplash.com/400x300/?abstract,art,colorful",
    category: "Abstract"
  },
  {
    id: 3,
    title: "Nature's Touch",
    price: "$180",
    artist: "Sarah Johnson",
    image: "https://source.unsplash.com/400x300/?nature,landscape,forest",
    category: "Landscape"
  },
  {
    id: 4,
    title: "Silent Portrait",
    price: "$200",
    artist: "David Kim",
    image: "https://source.unsplash.com/400x300/?portrait,woman,art",
    category: "Portrait"
  },
  {
    id: 5,
    title: "Urban Vibes",
    price: "$160",
    artist: "Lisa Wang",
    image: "https://source.unsplash.com/400x300/?city,urban,street-art",
    category: "Abstract"
  },
  {
    id: 6,
    title: "Ocean Whispers",
    price: "$190",
    artist: "Michael Brown",
    image: "https://source.unsplash.com/400x300/?ocean,beach,art",
    category: "Landscape"
  },
  {
    id: 7,
    title: "Golden Age",
    price: "$220",
    artist: "Emma Wilson",
    image: "https://source.unsplash.com/400x300/?vintage,portrait,classic",
    category: "Portrait"
  },
  {
    id: 8,
    title: "Cosmic Dreams",
    price: "$250",
    artist: "Alex Turner",
    image: "https://source.unsplash.com/400x300/?galaxy,space,abstract",
    category: "Abstract"
  }
];

const categories = [
  { name: "Abstract", icon: "🎨", count: 3 },
  { name: "Landscape", icon: "🌄", count: 3 },
  { name: "Portrait", icon: "👤", count: 2 }
];

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isLoading, setIsLoading] = useState(true);
  const [visibleArtworks, setVisibleArtworks] = useState(8);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => setIsLoading(false), 1000);
  }, []);

  const filteredArtworks = selectedCategory === "All" 
    ? artworks 
    : artworks.filter(art => art.category === selectedCategory);

  const handleViewArtwork = (artwork) => {
    console.log("Viewing artwork:", artwork);
    // Add your navigation or modal logic here
    alert(`Viewing: ${artwork.title} by ${artwork.artist}`);
  };

  const loadMore = () => {
    setVisibleArtworks(prev => prev + 4);
  };

  return (
    <>
      {/* Hero Section */}
      <div className="hero-section d-flex align-items-center text-center text-white">
        <div className="container">
          <h1 className="display-4 fw-bold animate__animated animate__fadeInUp">
            Discover Beautiful Art
          </h1>
          <p className="lead mb-4">
            Explore unique and inspiring artworks from talented artists worldwide
          </p>
        
        </div>
      </div>

      {/* Featured Artworks */}
      <Gallery/>

      {/* Categories Section */}
      <div className="container my-5">
        <h2 className="text-center mb-4">Browse Categories</h2>
        <div className="row text-center">
          {categories.map((category, index) => (
            <div className="col-md-4 mb-3" key={category.name}>
              <div 
                className="category-card p-4 shadow-sm"
                onClick={() => setSelectedCategory(category.name)}
                style={{
                  animation: `fadeInUp 0.5s ease-out ${index * 0.2}s both`
                }}
              >
                <div style={{ fontSize: "3rem", marginBottom: "10px" }}>
                  {category.icon}
                </div>
                <h4>{category.name}</h4>
                
              </div>
            </div>
          ))}
        </div>
      </div>

     
          <ContactUs></ContactUs>
      <Footer />
    </>
  );
};

export default Home;