import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import ArchitecturalStyles from './components/ArchitecturalStyles';
import HeritageGallery from './components/HeritageGallery';
import {
	SpacesAndElements,
	RestorationGuides,
	Professionals,
} from './components/NewSection';
import ContactSection from './components/ContactSection';

const Home = () => {
	return (
		<div className="min-h-screen bg-white">
			<Navbar />
			<HeroSection />
			<FeaturesSection />
			<ArchitecturalStyles />
			<SpacesAndElements />
			<RestorationGuides />
			<HeritageGallery />
			<Professionals />
			<ContactSection />
		</div>
	);
};

function App() {
	return (
		<div className="App">
			<BrowserRouter>
				<Routes>
					<Route path="/" element={<Home />} />
				</Routes>
			</BrowserRouter>
		</div>
	);
}

export default App;
