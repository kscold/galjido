interface GaljidoLogoProps {
	size?: number;
	className?: string;
}

export default function GaljidoLogo({ size = 36, className = '' }: GaljidoLogoProps) {
	return (
		<svg
			width={size}
			height={size}
			viewBox="0 0 48 48"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			className={className}
		>
			{/* Map pin body - rounded teardrop shape */}
			<path
				d="M24 4C15.163 4 8 10.935 8 19.5C8 30.5 24 44 24 44C24 44 40 30.5 40 19.5C40 10.935 32.837 4 24 4Z"
				fill="url(#pin-gradient)"
			/>
			{/* Inner circle (pin head) */}
			<circle cx="24" cy="19" r="9" fill="white" opacity="0.95" />
			{/* Question mark "?" - the core brand identity */}
			<path
				d="M22.2 16.1C22.2 14.6 23.3 13.5 24.8 13.5C26.1 13.5 27.2 14.4 27.2 15.8C27.2 17.4 25.8 17.8 24.9 18.8C24.4 19.4 24.2 19.9 24.2 20.8"
				stroke="url(#q-gradient)"
				strokeWidth="2.2"
				strokeLinecap="round"
			/>
			{/* Question mark dot */}
			<circle cx="24.2" cy="23.5" r="1.3" fill="url(#q-gradient)" />
			{/* Subtle highlight on pin */}
			<ellipse cx="18" cy="14" rx="4" ry="5" fill="white" opacity="0.15" />
			<defs>
				<linearGradient id="pin-gradient" x1="12" y1="4" x2="36" y2="44" gradientUnits="userSpaceOnUse">
					<stop stopColor="#34d399" />
					<stop offset="1" stopColor="#059669" />
				</linearGradient>
				<linearGradient id="q-gradient" x1="22" y1="13" x2="28" y2="24" gradientUnits="userSpaceOnUse">
					<stop stopColor="#059669" />
					<stop offset="1" stopColor="#10b981" />
				</linearGradient>
			</defs>
		</svg>
	);
}
