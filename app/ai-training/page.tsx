import type { Metadata } from 'next'
import { Cells } from '@/components/grid/cells'
import { CtaBand } from '@/components/grid/cta-band'
import { Faq } from '@/components/grid/faq'
import { PageHero } from '@/components/grid/page-hero'
import { Rows } from '@/components/grid/rows'
import { Section } from '@/components/grid/section'
import { TextCell } from '@/components/grid/text-cell'

export const metadata: Metadata = {
  title: 'Hands-on AI Training for Development Teams',
  description:
    'Help your in-house developers use AI effectively through hands-on training, live project coaching, and quarterly or half-yearly skill refresh sessions.',
}

const classroom = [
  { label: 'Your people', value: 'Build skills within the team you already have.' },
  { label: 'Your project', value: 'Apply learning to meaningful work in your own codebase.' },
  { label: 'Our guidance', value: 'Get help with planning, development, testing, and review.' },
  { label: 'Regular refreshes', value: 'Revisit skills every three or six months.' },
]

const programme = [
  {
    title: 'Choose the right project',
    detail:
      'Review current skills and select a manageable feature, improvement, or project milestone. Agree the goals, tools, access, and quality checks.',
  },
  {
    title: 'Build a shared foundation',
    detail:
      'Run practical sessions on giving AI useful context, planning changes, reviewing suggestions, and checking results. Use examples from your work.',
  },
  {
    title: 'Coach through delivery',
    detail:
      'Guide your developers as they plan, build, test, and review the agreed work. Use working sessions and project reviews to address real questions as they arise.',
  },
  {
    title: 'Review and refresh',
    detail:
      'Capture what worked, where the team needs more practice, and how to improve. Continue with quarterly or half-yearly refresh sessions.',
  },
]

const skills = [
  {
    title: 'Give AI the right context',
    text: 'Explain the task, relevant code, constraints, and expected result. Turn broad requests into clear, manageable steps.',
  },
  {
    title: 'Understand existing software',
    text: 'Explore unfamiliar code, follow how a feature works, and check AI explanations against the application.',
  },
  {
    title: 'Build and improve features',
    text: 'Use AI to support development and refactoring. Keep changes focused, understandable, and consistent with your team’s standards.',
  },
  {
    title: 'Test and investigate issues',
    text: 'Create useful tests, reproduce problems, and assess suggested fixes. Check behaviour before accepting a change.',
  },
  {
    title: 'Review with confidence',
    text: 'Spot incorrect assumptions, unnecessary changes, and security concerns. Learn when to refine a suggestion or take a different approach.',
  },
  {
    title: 'Make good habits repeatable',
    text: 'Use shared instructions, review checklists, and clear documentation. Manage tool usage and cost as part of everyday development.',
  },
]

const oversight = [
  {
    title: 'Practical oversight',
    detail:
      'Agree milestones, review how AI is being used, and help resolve obstacles within the coaching scope.',
  },
  {
    title: 'Clear ownership',
    detail:
      'Your team retains its code, project priorities, approvals, and release decisions. Coaching responsibilities and availability are agreed at the start.',
  },
  {
    title: 'Quality and security',
    detail:
      'Work within your approved tools, access rules, and data policies. Review changes and run tests before they enter your release process.',
  },
  {
    title: 'Useful measures',
    detail:
      'Review agreed signals such as task completion time, rework, test quality, and developer confidence to see what is improving.',
  },
]

const refreshes = [
  {
    title: 'Quarterly refresh',
    text: 'A closer follow-up rhythm for teams actively expanding AI use. Review recent work, address recurring questions, and practise new approaches on current tasks.',
  },
  {
    title: 'Half-yearly refresh',
    text: 'A broader review for teams with established working habits. Revisit standards, assess relevant tool changes, and refresh skills using examples from recent projects.',
  },
  {
    title: 'In every refresh',
    text: 'A review of current practices, focused hands-on exercises, and agreed next steps. Session length, participants, and any support between sessions are agreed as part of the engagement.',
  },
]

const takeaways = [
  {
    title: 'Experience on your own code',
    detail:
      'Hands-on practice applying AI to the agreed project tasks, with reviews and lessons your team can reuse.',
  },
  {
    title: 'A team playbook',
    detail:
      'Working guidance for task planning, useful context, code review, testing, and responsible tool use.',
  },
  {
    title: 'Reusable examples and checklists',
    detail:
      'Project-based examples, instructions, and review checks that support consistent practice.',
  },
  {
    title: 'A continuing learning plan',
    detail:
      'A summary of progress, areas for more practice, and priorities for the next quarterly or half-yearly refresh.',
  },
]

const questions = [
  {
    question: 'Do our developers need AI experience?',
    answer:
      'No. We start by understanding the team’s current skills and adapt the exercises. Developers should be familiar with the software and development tasks they will work on.',
  },
  {
    question: 'What counts as a live project?',
    answer:
      'A real project, feature, or improvement from your backlog with a manageable scope and clear goals. Learning can take place in an approved development environment using your normal review and release process.',
  },
  {
    question: 'Will Arctech manage the entire project?',
    answer:
      'This service focuses on training, project coaching, and oversight of AI working practices. We agree who leads each activity and how progress is reviewed. If you also need development capacity or full project delivery, we can discuss that separately.',
  },
  {
    question: 'How long does the programme take, and what does it cost?',
    answer:
      'The scope depends on team size, current skills, project complexity, and the amount of coaching required. We agree the schedule, fees, tool requirements, and refresh arrangement before starting.',
  },
]

export default function AiTrainingPage() {
  return (
    <>
      <PageHero
        label="AI training & coaching"
        title="Build your team’s AI skills on a real project."
        lede="Help your in-house developers use AI confidently in their everyday work. We combine hands-on training with guidance through a live project, then keep skills current with quarterly or half-yearly refresh sessions."
        facts={classroom}
      />

      <Section
        label="Approach"
        title="Make AI a useful part of how your team works."
        lede={
          <>
            <p>
              Your developers may be trying AI for the first time, using it
              inconsistently, or looking for a better way to apply it across
              projects. We meet them where they are and build shared habits
              around real development tasks.
            </p>
            <p>
              The aim is faster progress, sound engineering decisions, and
              software your team understands and can maintain. Developers
              practise the work themselves, with experienced engineers guiding
              them.
            </p>
          </>
        }
      />

      <Section
        label="Programme"
        title="Learn together. Apply it as you build."
        lede={
          <p>
            We agree a practical scope around your team’s experience,
            technology, and project schedule.
          </p>
        }
      >
        <Rows items={programme} numbered />
      </Section>

      <Section
        tone="muted"
        label="Skills"
        title="Skills that carry into the next project."
        lede={
          <p>
            Training can include tools such as Codex and Claude Code, shaped
            around the tools your organisation approves.
          </p>
        }
      >
        <Cells cols={3}>
          {skills.map((skill) => (
            <TextCell key={skill.title} title={skill.title}>
              <p>{skill.text}</p>
            </TextCell>
          ))}
        </Cells>
      </Section>

      <Section
        tone="ink"
        label="For team leads"
        title="Support for developers and their team leads."
        lede={
          <p>
            We help structure the learning, guide AI use during the agreed
            project work, and review progress with your leads. Your team stays
            involved in the decisions and builds the confidence to continue
            independently.
          </p>
        }
      >
        <Rows items={oversight} />
      </Section>

      <Section
        label="Refresh rhythm"
        title="A refresh rhythm that fits your team."
        lede={
          <p>
            Return to real project examples, review how the team is using AI,
            and practise relevant changes in tools and working methods.
          </p>
        }
      >
        <Cells cols={3}>
          {refreshes.map((refresh) => (
            <TextCell key={refresh.title} title={refresh.title}>
              <p>{refresh.text}</p>
            </TextCell>
          ))}
        </Cells>
      </Section>

      <Section
        tone="muted"
        label="What you keep"
        title="Practical experience and a way to keep improving."
      >
        <Rows items={takeaways} />
      </Section>

      <Section label="Questions" title="Planning the right engagement.">
        <Faq items={questions} />
      </Section>

      <CtaBand
        title="What could your developers achieve with better AI skills?"
        text="Tell us about your team, the tools you use, and a project you have in mind. We’ll help shape a practical training and coaching plan."
      />
    </>
  )
}
