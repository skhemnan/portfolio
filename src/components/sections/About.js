/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react'
import memojiSmile from '../../assets/memoji-smile.png'
import memojiFocus from '../../assets/memoji-focus.png'

const links = {
	popl: 'https://popl.co',
	gajigesa: 'https://techcrunch.com/2021/02/03/gajigesa-a-fintech-startup-serving-underbanked-indonesian-workers-raises-2-5-million-seed-round/',
	bitvore: 'https://bondwave.com/bondwave-acquires-bitvore-fixed-income-data-analytics-business/',
	filtable: 'https://github.com/skhemnan/filtable',
	visitr: 'http://skhemnan.github.io/visitr',
	calendly: 'https://calendly.com/saahil-khemnani/introductory-call',
	email: 'mailto:saahil.khemlani@gmail.com',
	linkedin: 'http://www.linkedin.com/in/hellosaahil',
	resume: `${process.env.PUBLIC_URL}/Saahil_Khemnani_Resume.pdf`
}

const experience = [
	{
		company: 'Popl',
		link: links.popl,
		role: 'Solutions Engineer (2026), Mobile Engineer (2025), Front-End Engineer (2024)',
		dates: 'Jan 2024 to Oct 2026',
		place: 'Los Angeles, CA',
		summary: 'AI lead capture and CRM sync platform. Built the web front end and the mobile app, then became the L3 escalation point for enterprise CRM and SSO integrations: Salesforce, HubSpot, Marketo, Dynamics 365, Zapier, Okta and Entra.'
	},
	{
		company: 'GajiGesa',
		link: links.gajigesa,
		role: 'Software Engineer',
		dates: 'Nov 2020 to Sep 2022',
		place: 'Jakarta, Indonesia',
		summary: 'Second engineering hire at an earned wage access fintech. Built two React Native Android apps for its rewards program and a 15-endpoint employer API in Node.js.'
	},
	{
		company: 'Stealth pet-tech startup',
		role: 'iOS Developer and Product Manager',
		dates: 'Dec 2021 to May 2022',
		place: 'San Jose, CA',
		summary: 'Sole mobile engineer on an iOS app for dog parks, with a serverless Firebase backend. Led five technical demos for stakeholders and investors.'
	},
	{
		company: 'Bitvore',
		link: links.bitvore,
		role: 'Sales Operations Analyst',
		dates: 'Jul 2017 to Jul 2020',
		place: 'Irvine, CA',
		summary: 'AI fintech news and data surveillance. Ran renewals and the CRM for 50+ clients, and built Node.js tooling for the operations team.'
	}
]

const projects = [
	{
		name: 'One-click SSO setup',
		where: 'at Popl',
		text: "A button in our internal tool that sets up a customer's SSO. A few hours of manual work now takes minutes, for 10 to 15 requests a month.",
		tags: ['React', 'Node.js', 'SSO']
	},
	{
		name: 'AI automations for support',
		where: 'at Popl',
		text: 'Six automations, including a Slack reply assistant, pre-call cheat sheets, call critiques, issue logging and first call resolution reports, all scheduled in GitHub.',
		tags: ['LLMs', 'GitHub', 'Slack']
	},
	{
		name: 'YTT',
		text: 'My terminal app for watching YouTube without the web app: a feed, a queue, and playback in mpv.',
		tags: ['Python', 'mpv']
	},
	{
		name: 'Action Button shortcuts',
		text: "One press on my iPhone starts a voice shortcut that runs on Apple's on-device AI.",
		tags: ['Siri Shortcuts', 'Apple Intelligence']
	},
	{
		name: 'Filtable',
		link: links.filtable,
		text: "A REST API to CSV converter I built for Bitvore's operations team to speed up acceptance testing of its AI sentiment algorithm.",
		tags: ['React', 'JavaScript']
	},
	{
		name: 'Visitr',
		link: links.visitr,
		text: "Tells you what to pack based on your destination's weather.",
		tags: ['JavaScript', 'Weather API']
	}
]

const toolbox = [
	{label: 'Integrations and APIs', items: 'REST APIs, webhooks, Postman, GraphQL, Salesforce, HubSpot, Marketo, Dynamics 365, Zapier'},
	{label: 'SSO', items: 'Okta, Entra, OneLogin'},
	{label: 'Support', items: 'Troubleshooting, bug reproduction, root cause analysis, L3 escalations, documentation, onboarding and training'},
	{label: 'Engineering', items: 'JavaScript, TypeScript, React, React Native, Node.js, SQL, Python, Git, Bash'},
	{label: 'Tools and AI', items: 'Sentry, Amplitude, GitBook, Slack, AI-powered workflows'}
]

const About = ({darkEnabled}) => {

	const [fade, setFade] = React.useState(false)

	// Load the glasses version up front so the swap is instant on first click
	React.useEffect(() => { const img = new Image(); img.src = memojiFocus }, [])

	const strong = darkEnabled ? 'white' : 'black'
	const body = fade
		? (darkEnabled ? '#5f5d55' : '#d9d9d9')
		: (darkEnabled ? '#d9d9d9' : '#55534b')
	const muted = darkEnabled ? '#a9a7a0' : '#79776c'

	// Key words stay dark when the Memoji is clicked, so the highlights pop out
	const K = ({children, link}) => link
		? <a className="key-link" style={{color: strong}} href={link} target="_blank" rel="noreferrer">{children}</a>
		: <span style={{color: strong}}>{children}</span>

	const Heading = ({children}) => <h2 className="about-heading" style={{color: strong}}>{children}</h2>

	return (
		<>
			<div className="about-icon">
				<p className={fade ? "hover-over" : "hover-over bounce-2"} style={{color: strong}}>{fade ? 'Click to undo' : 'Click me!'}</p>
				<a
					onClick={() => {setFade(f => !f)}}
					role="button"
					aria-pressed={fade}
					title={fade ? 'Show all text' : 'Highlight the key words'}
					style={{cursor: 'pointer'}}
				>
					<img src={fade ? memojiFocus : memojiSmile} alt="Saahil's Memoji" style={{width: 'auto', height: 150}}/>
				</a>
			</div>

			<div className="about-page">

				<section className="about-block">
					<p className="about-body" style={{color: body}}>
						Hello friend! I'm Saahil, a <K>solutions and support engineer</K> in Southern California.
						For almost three years I was at <K link={links.popl}>Popl</K>, an AI lead capture and CRM sync platform.
						I started in <K>front end engineering</K>, moved to <K>mobile engineering</K>, and ended as a <K>Solutions Engineer</K> and
						the <K>L3 escalation point</K> for enterprise integrations. That meant jumping on calls when <K>Salesforce</K>,{' '}
						<K>HubSpot</K>, <K>Marketo</K> or <K>SSO</K> wasn't behaving, reading the logs and API payloads live,
						and explaining the fix in plain English.
					</p>
					<p className="about-body" style={{color: body}}>
						When the same problem kept coming back, I fixed it at the source. I rewrote our <K>knowledge base</K> and
						customer docs, built a <K>one-click SSO setup</K> that turned a few hours of manual work into a few minutes,
						and wrote <K>six AI-powered automations</K> for the team.
					</p>
					<p className="about-body" style={{color: body}}>
						Before Popl, I was the <K>second engineer</K> at <K link={links.gajigesa}>GajiGesa</K>, a fintech startup in Jakarta,
						built an <K>iOS app</K> for a pet-tech startup, and ran sales operations at <K link={links.bitvore}>Bitvore</K>.
						That mix is why I like this work: I can read the code, and I like talking to the people who use it.
					</p>
					<p className="about-body" style={{color: body}}>
						Outside work, I build little <K>automations</K> and <K>scripts</K> on my iPhone and Mac. I like pulling data out of
						messy places, like <K>scraping</K> sites and APIs, and turning it into a faster, cleaner UI than the one it came from. When I'm not tinkering, you'll find me
						watching Marvel movies or eating a Chipotle burrito. I'd love to chat, so <K link={links.calendly}>schedule a call</K>!
					</p>
				</section>

				<section className="about-block">
					<Heading>experience.</Heading>
					{experience.map(job => (
						<div className="job" key={job.company}>
							<div className="job-top">
								<h3 className="job-company" style={{color: strong}}>
									{job.link ? <a className="key-link" style={{color: strong}} href={job.link} target="_blank" rel="noreferrer">{job.company}</a> : job.company}
								</h3>
								<span className="job-dates" style={{color: muted}}>{job.dates}</span>
							</div>
							<p className="job-role" style={{color: strong}}>{job.role} · <span style={{color: muted}}>{job.place}</span></p>
							<p className="about-body" style={{color: body}}>{job.summary}</p>
						</div>
					))}
					<div className="job">
						<h3 className="job-company" style={{color: strong}}>Education</h3>
						<p className="about-body" style={{color: body}}>M.S. Software Engineering, California State University, Fullerton, 2023</p>
						<p className="about-body" style={{color: body}}>B.S. Business Information Management, University of California, Irvine, 2017</p>
					</div>
				</section>

				<section className="about-block">
					<Heading>projects.</Heading>
					<div className="project-grid">
						{projects.map(p => (
							<div className="project-card" key={p.name} style={{borderColor: darkEnabled ? '#4a4d66' : '#d9d9d9'}}>
								<h3 className="project-name" style={{color: strong}}>
									{p.link ? <a className="key-link" style={{color: strong}} href={p.link} target="_blank" rel="noreferrer">{p.name}</a> : p.name}
									{p.where && <span className="project-where" style={{color: muted}}> {p.where}</span>}
								</h3>
								<p className="about-body" style={{color: body}}>{p.text}</p>
								<p className="project-tags" style={{color: muted}}>{p.tags.join(' · ')}</p>
							</div>
						))}
					</div>
				</section>

				<section className="about-block">
					<Heading>toolbox.</Heading>
					{toolbox.map(t => (
						<p className="about-body toolbox-line" key={t.label} style={{color: body}}>
							<span style={{color: strong}}>{t.label}:</span> {t.items}
						</p>
					))}
				</section>

				<section className="about-block">
					<Heading>say hi.</Heading>
					<p className="about-body" style={{color: body}}>
						I'm looking for my next solutions or support role, and I'd love to chat.{' '}
						<K link={links.email}>Email me</K>, find me on <K link={links.linkedin}>LinkedIn</K>,{' '}
						or <K link={links.calendly}>schedule a call</K>. You can also <K link={links.resume}>download my resume</K>.
					</p>
				</section>

			</div>
		</>
	)
}

export default About
