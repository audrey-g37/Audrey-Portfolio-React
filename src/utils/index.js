import { Github, Linkedin, Mailbox2 } from 'react-bootstrap-icons';

// project imports
import PasswordGenImg from '../images/password-generator-screenshot.png';
import TeamGenImg from '../images/team-generator-screenshot.png';
import EmployeeDemo from '../images/Employee-Tracker-Demo.gif';
import READMEDemo from '../images/README-Generator-Demo.gif';
import GripImg from '../images/grip-screenshot.png';
import SSImg from '../images/SS-customization.png';

export const projects = [
	{
		title: 'GRIP Vacation Planner',
		githubParams: 'vacation-planning-app',
		image: GripImg,
		description: `A vacation planning app where users can create a group trip, keep track of tasks to complete and monitor budget.`,
		// * commenting out for non-dev roles
		// devDetails: [
		// 	`React App`,
		// 	`Hosted on a Digital Ocean Droplet`,
		// 	`MongoDB and mongoose`,
		// 	`OAuth for authorization`
		// ],
		demoLink: `https://grip.webappsbyaudreyapi.dev/`,
		video: false,
		demoAccount: {
			userName: 'testuser@test-grip.org',
			password: 'testing123'
		}
	}
];

export const linkLabels = [
	{
		text: `LinkedIn`,
		tooltipText: 'My LinkedIn',
		icon: <Linkedin />,
		url: 'https://www.linkedin.com/in/audreygillies37/',
		header: true,
		footer: true
	},
	{
		text: `audrey.gillies@gmail.com`,
		tooltipText: 'Contact Me',
		icon: <Mailbox2 />,
		onClick: () => {},
		header: false,
		footer: true
	},
	{
		text: `Github`,
		tooltipText: 'Personal',
		icon: <Github />,
		url: 'https://github.com/audrey-g37',
		header: false,
		footer: true
	}
];

export const navLabels = [
	{
		text: 'Work/Projects',
		eventKey: 'Projects'
	},
	{
		text: 'Contact',
		eventKey: 'Contact'
	},
	{
		text: 'LinkedIn',
		eventKey: 'linkedin',
		href: 'https://linkedin.com/in/audreygillies37',
		menuOnly: true
	},
	{
		text: 'Résumé',
		eventKey: 'resume',
		href: 'AudreyGillies_Resume_2023.pdf'
	}
];
