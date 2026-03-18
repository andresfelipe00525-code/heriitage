import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navigationLinks = [
	{ name: 'Home', id: 'home' },
	{ name: 'Architectural Styles', id: 'architectural-styles' },
	{ name: 'Spaces & Elements', id: 'spaces' },
	{ name: 'Restoration Guides', id: 'restoration' },
	{ name: 'Gallery', id: 'gallery' },
	{ name: 'Professionals', id: 'professionals' },
	{ name: 'Contact', id: 'contact' },
];

const Navbar = () => {
	const [menuOpen, setMenuOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const [active, setActive] = useState('home');

	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY > 20);
		};
		window.addEventListener('scroll', handleScroll);
		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	const scrollToSection = (id) => {
		if (id === 'home') {
			window.scrollTo({ top: 0, behavior: 'smooth' });
		} else {
			const section = document.getElementById(id);
			if (section) {
				section.scrollIntoView({ behavior: 'smooth' });
			}
		}
		setActive(id);
		setMenuOpen(false);
	};

	return (
		<nav
			className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
				scrolled
					? 'bg-white shadow-md border-b border-gray-100'
					: 'bg-white/95 border-b border-gray-200'
			}`}
		>
			{/* Top decorative line */}
			<div className="h-0.5 bg-gray-900 w-full" />

			<div className="max-w-7xl mx-auto px-6 lg:px-8">
				<div className="flex justify-between items-center h-16">
					{/* Logo */}
					<div
						className="flex items-center gap-3 cursor-pointer group"
						onClick={() => scrollToSection('home')}
					>
						<div className="w-9 h-9 bg-gray-900 rounded flex items-center justify-center group-hover:bg-gray-700 transition-colors">
							<span className="text-white font-bold text-lg tracking-tight">
								H
							</span>
						</div>
						<div className="flex flex-col leading-none">
							<span className="font-bold text-base text-gray-900 tracking-widest uppercase">
								Heritage
							</span>
							<span className="text-[9px] text-gray-400 tracking-[0.2em] uppercase">
								Architecture & Restoration
							</span>
						</div>
					</div>

					{/* Desktop links */}
					<div className="hidden lg:flex items-center">
						{navigationLinks.map((link, index) => (
							<React.Fragment key={link.id}>
								<button
									onClick={() => scrollToSection(link.id)}
									className={`relative px-3 py-1 text-xs font-medium tracking-wider uppercase transition-all duration-200 whitespace-nowrap
                    ${
											active === link.id
												? 'text-gray-900'
												: 'text-gray-500 hover:text-gray-900'
										}`}
								>
									{link.name}
									{active === link.id && (
										<span className="absolute bottom-0 left-3 right-3 h-0.5 bg-gray-900 rounded-full" />
									)}
								</button>
								{index < navigationLinks.length - 1 && (
									<span className="text-gray-200 text-xs">|</span>
								)}
							</React.Fragment>
						))}
					</div>

					{/* Mobile menu button */}
					<div className="lg:hidden">
						<button
							onClick={() => setMenuOpen(!menuOpen)}
							className="w-9 h-9 rounded flex items-center justify-center hover:bg-gray-100 transition-colors"
						>
							{menuOpen ? (
								<X className="w-5 h-5" />
							) : (
								<Menu className="w-5 h-5" />
							)}
						</button>
					</div>
				</div>
			</div>

			{/* Mobile dropdown */}
			{menuOpen && (
				<div className="lg:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-1 shadow-lg">
					{navigationLinks.map((link) => (
						<button
							key={link.id}
							onClick={() => scrollToSection(link.id)}
							className={`text-xs font-medium tracking-wider uppercase text-left py-2.5 border-b border-gray-50 transition-colors
                ${active === link.id ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'}`}
						>
							{link.name}
						</button>
					))}
				</div>
			)}
		</nav>
	);
};

export default Navbar;
