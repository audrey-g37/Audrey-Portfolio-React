import React from 'react';
import { Row, Col } from 'react-bootstrap';

// project imports
import '../styles/about.css';

const skills = [
	`ReactJS`,
	`JavaScript`,
	`HTML`,
	`CSS`,
	`MongoDB`,
	`Mongoose`,
	`NodeJS`,
	`Axios HTTP`,
	`Digital Ocean Droplets`,
	`Shopify/Liquid files`,
	`Twilio/SendGrid`,
	`AWS Cognito`,
	`AWS S3 Buckets`,
	`AWS Lambda`,
	`AWS Amplify`,
	`Github`,
	`Jira`
];

const Skills = () => {
	return (
		<Row id='about-me'>
			<Col>
				<Row>
					<hr />
					{skills.map((skill, index) => (
						<Col key={index} style={{ display: 'inline', whiteSpace: 'nowrap' }}>
							{skill}
						</Col>
					))}
				</Row>
			</Col>
		</Row>
	);
};

export default Skills;
