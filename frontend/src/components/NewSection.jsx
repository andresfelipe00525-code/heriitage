import React from 'react';
import { Wrench, Home, Star, MapPin, Clock } from 'lucide-react';

const spaces = [
	{
		id: 1,
		title: 'Colonial Courtyards',
		category: 'Outdoor',
		description:
			'Interior courtyards designed to bring natural light and ventilation into the heart of heritage homes.',
		image:
			'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
	},
	{
		id: 2,
		title: 'Vaulted Ceilings',
		category: 'Interior',
		description:
			'Hand-crafted wooden and stone vaulted ceilings that define the grandeur of colonial architecture.',
		image:
			'https://images.unsplash.com/photo-1586105251261-72a756497a11?w=800&q=80',
	},
	{
		id: 3,
		title: 'Ornate Doorways',
		category: 'Elements',
		description:
			'Carved mahogany and cedar doorways that serve as the signature element of heritage facades.',
		image:
			'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
	},
	{
		id: 4,
		title: 'Heritage Windows',
		category: 'Elements',
		description:
			'Wooden shuttered windows with ironwork grilles, restored to their original craftsmanship.',
		image:
			'https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=80',
	},
	{
		id: 5,
		title: 'Stone Staircases',
		category: 'Interior',
		description:
			'Sweeping staircases in hand-cut stone, a defining feature of colonial mansion interiors.',
		image:
			'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
	},
	{
		id: 6,
		title: 'Tiled Patios',
		category: 'Outdoor',
		description:
			'Handmade cement and ceramic tile work that creates vibrant outdoor living spaces.',
		image:
			'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80',
	},
];

const guides = [
	{
		id: 1,
		title: 'Facade Restoration',
		duration: '3–6 weeks',
		difficulty: 'Expert',
		description:
			'Step-by-step process for cleaning, repairing, and repointing colonial stone and brick facades.',
		icon: Home,
	},
	{
		id: 2,
		title: 'Wooden Element Revival',
		duration: '1–3 weeks',
		difficulty: 'Intermediate',
		description:
			'Techniques for stripping, repairing, and refinishing original wooden doors, windows, and beams.',
		icon: Wrench,
	},
	{
		id: 3,
		title: 'Ironwork Conservation',
		duration: '1–2 weeks',
		difficulty: 'Intermediate',
		description:
			'How to treat, restore, and replicate original colonial ironwork including railings and grilles.',
		icon: Wrench,
	},
	{
		id: 4,
		title: 'Historic Tile Restoration',
		duration: '2–4 weeks',
		difficulty: 'Expert',
		description:
			'Sourcing, cleaning, and relaying original cement and ceramic tiles using authentic methods.',
		icon: Home,
	},
	{
		id: 5,
		title: 'Structural Reinforcement',
		duration: '4–12 weeks',
		difficulty: 'Expert',
		description:
			'Modern seismic upgrades that strengthen heritage buildings without compromising integrity.',
		icon: Wrench,
	},
	{
		id: 6,
		title: 'Interior Paint & Plaster',
		duration: '1–2 weeks',
		difficulty: 'Beginner',
		description:
			'Traditional lime-based plaster and natural pigment techniques for colonial interior finishes.',
		icon: Home,
	},
];

const professionals = [
	{
		id: 1,
		name: 'Carlos Mendoza',
		specialty: 'Heritage Architect',
		location: 'Cartagena, Colombia',
		rating: 4.9,
		reviews: 128,
		image:
			'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
	},
	{
		id: 2,
		name: 'Ana Lucía Reyes',
		specialty: 'Restoration Conservator',
		location: 'Bogotá, Colombia',
		rating: 4.8,
		reviews: 94,
		image:
			'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
	},
	{
		id: 3,
		name: 'Miguel Ángel Torres',
		specialty: 'Colonial Craftsman',
		location: 'Mompox, Colombia',
		rating: 5.0,
		reviews: 67,
		image:
			'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
	},
	{
		id: 4,
		name: 'Isabel Fontaine',
		specialty: 'Historic Interior Designer',
		location: 'Santa Marta, Colombia',
		rating: 4.7,
		reviews: 112,
		image:
			'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
	},
	{
		id: 5,
		name: 'Rodrigo Castillo',
		specialty: 'Structural Engineer',
		location: 'Popayán, Colombia',
		rating: 4.9,
		reviews: 83,
		image:
			'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
	},
	{
		id: 6,
		name: 'Valentina Cruz',
		specialty: 'Tile & Mosaic Specialist',
		location: 'Cartagena, Colombia',
		rating: 4.8,
		reviews: 59,
		image:
			'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80',
	},
];

const difficultyColor = {
	Beginner: 'bg-green-100 text-green-700',
	Intermediate: 'bg-yellow-100 text-yellow-700',
	Expert: 'bg-red-100 text-red-700',
};

export const SpacesAndElements = () => (
	<section id="spaces" className="py-24 bg-gray-50 scroll-mt-20">
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div className="text-center mb-16">
				<h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
					Spaces & Elements
				</h2>
				<p className="text-lg text-gray-600 max-w-3xl mx-auto">
					Explore the defining architectural elements and spaces that make
					heritage properties truly unique
				</p>
			</div>
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
				{spaces.map((item) => (
					<div
						key={item.id}
						className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 border border-gray-100 group cursor-pointer"
					>
						<div className="relative h-56 overflow-hidden">
							<img
								src={item.image}
								alt={item.title}
								className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
							/>
							<span className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-gray-700">
								{item.category}
							</span>
						</div>
						<div className="p-6">
							<h3 className="text-xl font-bold text-gray-900 mb-2">
								{item.title}
							</h3>
							<p className="text-gray-600 leading-relaxed text-sm">
								{item.description}
							</p>
						</div>
					</div>
				))}
			</div>
		</div>
	</section>
);

export const RestorationGuides = () => (
	<section id="restoration" className="py-24 bg-white scroll-mt-20">
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div className="text-center mb-16">
				<h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
					Restoration Guides
				</h2>
				<p className="text-lg text-gray-600 max-w-3xl mx-auto">
					Expert guidance for every stage of your heritage property restoration
					journey
				</p>
			</div>
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
				{guides.map((guide) => {
					const IconComponent = guide.icon;
					return (
						<div
							key={guide.id}
							className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group cursor-pointer"
						>
							<div className="w-14 h-14 bg-gray-900 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
								<IconComponent className="w-7 h-7 text-white" />
							</div>
							<div className="flex items-center gap-2 mb-3">
								<span
									className={`px-2 py-1 rounded-full text-xs font-medium ${difficultyColor[guide.difficulty]}`}
								>
									{guide.difficulty}
								</span>
								<span className="flex items-center gap-1 text-xs text-gray-500">
									<Clock className="w-3 h-3" />
									{guide.duration}
								</span>
							</div>
							<h3 className="text-xl font-bold text-gray-900 mb-3">
								{guide.title}
							</h3>
							<p className="text-gray-600 leading-relaxed text-sm">
								{guide.description}
							</p>
							<button className="mt-6 w-full py-2.5 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all duration-300">
								Read Guide
							</button>
						</div>
					);
				})}
			</div>
		</div>
	</section>
);

export const Professionals = () => (
	<section id="professionals" className="py-24 bg-gray-50 scroll-mt-20">
		<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div className="text-center mb-16">
				<h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
					Professionals
				</h2>
				<p className="text-lg text-gray-600 max-w-3xl mx-auto">
					Connect with certified heritage specialists, architects, and
					craftspeople across Colombia
				</p>
			</div>
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
				{professionals.map((pro) => (
					<div
						key={pro.id}
						className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group cursor-pointer"
					>
						<div className="flex items-center gap-4 mb-4">
							<img
								src={pro.image}
								alt={pro.name}
								className="w-16 h-16 rounded-full object-cover group-hover:scale-105 transition-transform duration-300"
							/>
							<div>
								<h3 className="text-lg font-bold text-gray-900">{pro.name}</h3>
								<p className="text-sm text-gray-500">{pro.specialty}</p>
							</div>
						</div>
						<div className="flex items-center gap-2 mb-4">
							<MapPin className="w-4 h-4 text-gray-400" />
							<span className="text-sm text-gray-500">{pro.location}</span>
						</div>
						<div className="flex items-center gap-1 mb-5">
							{[...Array(5)].map((_, i) => (
								<Star
									key={i}
									className={`w-4 h-4 ${i < Math.floor(pro.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200 fill-gray-200'}`}
								/>
							))}
							<span className="text-sm text-gray-600 ml-1">
								{pro.rating} ({pro.reviews} reviews)
							</span>
						</div>
						<button className="w-full py-2.5 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all duration-300">
							View Profile
						</button>
					</div>
				))}
			</div>
		</div>
	</section>
);
