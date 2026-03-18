import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const ContactSection = () => {
	const [form, setForm] = useState({ name: '', email: '', message: '' });

	const handleChange = (e) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	return (
		<section id="contact" className="py-12 bg-gray-900">
			<div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center mb-8">
					<h2 className="text-2xl font-bold text-white mb-2">Get in Touch</h2>
					<p className="text-sm text-gray-400">
						Have a project in mind? We'd love to hear from you.
					</p>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
					<div className="lg:col-span-2 flex flex-col gap-4">
						<div className="flex items-center gap-3">
							<Mail className="w-4 h-4 text-gray-400 shrink-0" />
							<p className="text-sm text-gray-400">hello@heritageproject.co</p>
						</div>
						<div className="flex items-center gap-3">
							<Phone className="w-4 h-4 text-gray-400 shrink-0" />
							<p className="text-sm text-gray-400">+57 300 000 0000</p>
						</div>
						<div className="flex items-center gap-3">
							<MapPin className="w-4 h-4 text-gray-400 shrink-0" />
							<p className="text-sm text-gray-400">
								Cartagena de Indias, Colombia
							</p>
						</div>
					</div>

					<div className="lg:col-span-3 flex flex-col gap-3">
						<div className="grid grid-cols-2 gap-3">
							<input
								type="text"
								name="name"
								value={form.name}
								onChange={handleChange}
								placeholder="Your name"
								className="px-3 py-2 bg-white/10 border border-white/20 rounded-md text-sm text-white placeholder-gray-500 focus:outline-none focus:border-white/40 transition-colors"
							/>
							<input
								type="email"
								name="email"
								value={form.email}
								onChange={handleChange}
								placeholder="your@email.com"
								className="px-3 py-2 bg-white/10 border border-white/20 rounded-md text-sm text-white placeholder-gray-500 focus:outline-none focus:border-white/40 transition-colors"
							/>
						</div>
						<textarea
							name="message"
							value={form.message}
							onChange={handleChange}
							rows={3}
							placeholder="Tell us about your project..."
							className="px-3 py-2 bg-white/10 border border-white/20 rounded-md text-sm text-white placeholder-gray-500 focus:outline-none focus:border-white/40 transition-colors resize-none"
						/>
						<button
							type="button"
							className="self-end px-6 py-2 bg-white text-gray-900 rounded-md text-sm font-medium hover:bg-gray-100 transition-all duration-300 flex items-center gap-2 group"
						>
							Send
							<Send className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
						</button>
					</div>
				</div>

				<div className="mt-10 pt-6 border-t border-white/10 text-center">
					<p className="text-gray-600 text-xs">
						© 2025 Heritage Project. All rights reserved.
					</p>
				</div>
			</div>
		</section>
	);
};

export default ContactSection;
