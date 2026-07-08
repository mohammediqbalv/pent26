import Container from './Container';

const Section = ({ id, children, className = '', centered = true, minHeight = false }) => {
	const centerClasses = centered ? 'flex flex-col items-center justify-center text-center w-full' : 'w-full';
	const minHClass = minHeight ? 'min-h-screen' : '';

	return (
		<section id={id} className={`py-[80px] md:py-[100px] lg:py-[140px] ${minHClass} ${className}`}>
			<Container>
				<div className={centerClasses}>{children}</div>
			</Container>
		</section>
	);
};

export default Section;
