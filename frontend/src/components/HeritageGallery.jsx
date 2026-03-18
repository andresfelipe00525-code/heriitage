import React from 'react';

const galleryItems = [
	{
		id: 1,
		title: 'Colonial Facade',
		category: 'Architecture',
		description:
			'Restored 18th century colonial facade with original ironwork and hand-carved wooden details.',
		image:
			'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80',
	},
	{
		id: 2,
		title: 'Courtyard Garden',
		category: 'Spaces',
		description:
			'Traditional interior courtyard transformed into a serene garden retreat.',
		image:
			'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
	},
	{
		id: 3,
		title: 'Heritage Doorway',
		category: 'Elements',
		description:
			'Hand-carved mahogany doors preserved and restored to their original glory.',
		image:
			'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
	},
	{
		id: 4,
		title: 'Stone Archways',
		category: 'Architecture',
		description:
			'Original stone archways carefully cleaned and reinforced for modern use.',
		image:
			'https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=800&q=80',
	},
	{
		id: 5,
		title: 'Tiled Floors',
		category: 'Elements',
		description:
			'Handmade cement tiles restored using traditional techniques and authentic pigments.',
		image:
			'https://images.unsplash.com/photo-1586105251261-72a756497a11?w=800&q=80',
	},
	{
		id: 6,
		title: 'Wooden Balcony',
		category: 'Spaces',
		description:
			'Second-floor balcony with original turned balusters and period-correct hardware.',
		image:
			'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80',
	},
];

const HeritageGallery = () => {
	return (
		<section
			id="gallery"
			className="py-24 bg-gradient-to-b from-gray-50 to-white scroll-mt-20"
		>
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center mb-16">
					<h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
						Heritage Gallery
					</h2>
					<p className="text-lg text-gray-600 max-w-3xl mx-auto">
						A curated collection of colonial architectural photography
						showcasing the beauty of heritage buildings
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
					{galleryItems.map((item) => (
						<div
							key={item.id}
							className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer"
						>
							<div className="relative h-80 overflow-hidden">
								<img
									src={item.image}
									alt={item.title}
									className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
							</div>
							<div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
								<span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium mb-3">
									{item.category}
								</span>
								<h3 className="text-xl font-bold mb-2">{item.title}</h3>
								<p className="text-sm text-gray-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
									{item.description}
								</p>
							</div>
						</div>
					))}
				</div>

				<div className="text-center">
					<button className="px-8 py-3.5 bg-gray-900 text-white rounded-md font-medium hover:bg-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl">
						View Full Gallery
					</button>
				</div>
			</div>
		</section>
	);
};

export default HeritageGallery;
