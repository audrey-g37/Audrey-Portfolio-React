import React from 'react';
import { Row, Col } from 'react-bootstrap';

// project imports
import '../styles/about.css';

const workSection = `Currently, I am working as a freelance developer to help small businesses create their very own custom websites.  I previously worked full-time for a consulting firm and engaged with clients to develop websites that fit their needs.  I enjoy communicating with clients to help them get the functionality they want, while keeping in mind the needs of their own customers. I like to consider the perspective of all potential users: from my not-so-tech-savvy grandparents to school-age children. I am always considering what adjustments could enhance and simplify user experience.`;

const About = () => {
	return (
		<Row id='about-me'>
			<Col>
				<Row>{workSection}</Row>
				<hr />
			</Col>
		</Row>
	);
};

export default About;
