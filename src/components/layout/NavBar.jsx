import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Scale, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function NavBar() {
	const location = useLocation();
	const [isOpen, setIsOpen] = useState(false);

	const navLinks = [
		{ name: 'Home', path: '/' },
		{ name: 'How Automation Works', path: '/how-automation-works' },
		{ name: 'Security', path: '/security' },
		{ name: 'Meet the Founders', path: '/meet-the-founders' },
	];

	return (
		<nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800 shadow-sm">
			<div className="container mx-auto px-4 sm:px-6 h-16 flex items-center justify-between relative">
				{/* Mobile: Logo */}
				<div className="md:hidden flex-1 flex items-center">
					<Link to="/" className="flex items-center space-x-2 group">
						<Scale className="text-blue-600 h-8 w-8 transition-transform group-hover:scale-110" />
						<span className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
							MadisonLegal
						</span>
					</Link>
				</div>

				{/* Hamburger Menu Button (Mobile) - positioned absolutely */}
				<button
					onClick={() => setIsOpen(!isOpen)}
					className="md:hidden absolute right-4 top-1/2 -translate-y-1/2 inline-flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-blue-600 transition-colors z-10"
					aria-label="Toggle menu"
				>
					{isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
				</button>

				{/* Desktop Layout */}
				<div className="hidden md:flex items-center justify-center gap-x-6 lg:gap-x-12 w-full">
					{/* Brand */}
					<Link to="/" className="flex items-center space-x-2 shrink-0 group">
						<Scale className="text-blue-600 h-8 w-8 transition-transform group-hover:scale-110" />
						<span className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
							MadisonLegal
						</span>
					</Link>

					{/* Desktop Links */}
					<div className="flex items-center space-x-6 lg:space-x-8">
						{navLinks.map((link) => (
							<Link
								key={link.name}
								to={link.path}
								className={`text-sm font-semibold whitespace-nowrap transition-colors hover:text-blue-600 ${location.pathname === link.path
									? 'text-blue-600'
									: 'text-slate-600 dark:text-slate-300'
									}`}
							>
								{link.name}
							</Link>
						))}
					</div>

					{/* CTA Button */}
					<div className="flex items-center shrink-0">
						<Button
							asChild
							size="sm"
							className="bg-gradient-to-br from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-none text-white font-bold px-6 shadow-lg shadow-purple-500/30 animate-scale-pulse hover:animate-none transition-all"
						>
							<Link to="/book-a-demo">Book a Demo</Link>
						</Button>
					</div>
				</div>
			</div>

			{/* Mobile Menu */}
			{isOpen && (
				<div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
					<div className="container mx-auto px-4 sm:px-6 py-5 flex flex-col space-y-4">
						<div className="flex flex-col space-y-3">
							{navLinks.map((link) => (
								<Link
									key={link.name}
									to={link.path}
									onClick={() => setIsOpen(false)}
									className={`text-sm font-semibold transition-colors py-2 hover:text-blue-600 ${location.pathname === link.path
										? 'text-blue-600'
										: 'text-slate-600 dark:text-slate-300'
										}`}
								>
									{link.name}
								</Link>
							))}
						</div>
						<Button
							asChild
							size="lg"
							className="bg-gradient-to-br from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-none text-white font-bold w-full shadow-lg shadow-purple-500/30 transition-all font-semibold"
							onClick={() => setIsOpen(false)}
						>
							<Link to="/book-a-demo">Book a Demo</Link>
						</Button>
					</div>
				</div>
			)}
		</nav>
	);
}
