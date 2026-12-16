---
title: "Connecting a distributed laboratory network"
summary: "One place for teams to manage laboratory visits, equipment bookings, events, approvals, and follow-up across locations."
lede: "For a large multinational provider of life-sciences technologies, analytical instruments, and laboratory products and services, we built one place to manage inquiries, bookings, events, and approvals across laboratory locations."
description: "How Arctech Info connected laboratory inquiries, visits, equipment bookings, events, and approvals across multiple locations."
status: published
featured: true
order: 1
sector: "Life sciences"
focus: "Web platform · Workflow automation"
facts:
  - label: "Engagement"
    value: "Ongoing engineering vendor"
  - label: "Core platform"
    value: "Angular + ASP.NET Core"
  - label: "Operational scope"
    value: "Request to feedback"
sections:
  - label: "Challenge"
    heading: "Scheduling was only one part of the problem."
    body: |-
      A laboratory visit can involve several teams, locations, and pieces of equipment. Staff need to check availability, gather documents and sample supplies, get approvals, and keep participants informed.

      The platform also needed to handle inquiries across divisions, events involving several labs, and walk-in visitors. Each type of request had its own checks, while teams needed a shared view of the work.
    items:
      - title: "Shared resources"
        detail: "Check availability so visits, bookings, and events do not compete for the same equipment."
      - title: "Clear handovers"
        detail: "Keep request details together as different teams assign, approve, and complete the work."
      - title: "Multiple roles"
        detail: "Give visitors, specialists, sales teams, and administrators the information and tools they need."
  - label: "Solution"
    heading: "One place to manage laboratory work."
    body: |-
      Arctech built a web platform that brings registration, inquiries, scheduling, approvals, and feedback together. Visitors and internal teams see the tools and tasks relevant to their role.

      Shared calendars check availability as dates, labs, or equipment change. Automated emails and reminders keep work moving, while notes, attachments, and approval histories record what was decided.
    items:
      - title: "Inquiry & visits"
        detail: "Record visitor details, choose labs and equipment, attach documents, and assign the right team."
      - title: "Equipment booking"
        detail: "Find available equipment, request approval, change bookings, and record required supplies."
      - title: "Events & engagement"
        detail: "Publish events, manage speakers and registrations, collect feedback, and share schedules."
  - label: "Partnership"
    heading: "A team that supports changing priorities."
    body: |-
      This platform is part of an ongoing relationship covering several client projects. Arctech provides development and support skills that the client can draw on as priorities change.

      Our engineers help build new features, improve existing applications, investigate issues, and provide ongoing support. Staying involved helps us retain knowledge of the client’s systems and needs.
    items:
      - title: "Product development"
        detail: "Build complete features, from the screens people use to the data and services behind them."
      - title: "Enhancement & investigation"
        detail: "Understand changing requirements, investigate issues, and deliver practical improvements."
      - title: "Broader support"
        detail: "The relationship also includes analytics support with a dedicated senior manager."
architecture:
  heading: "Connected tools that are easier to maintain."
  body: "The system separates screens, business rules, data, and background tasks into clear parts. This lets engineers improve one area without making the whole application harder to maintain."
  layers:
    - name: "Angular SPA"
      detail: "Reactive forms, calendars and operational grids"
    - name: ".NET API"
      detail: "Authenticated application endpoints"
    - name: "Domain layer"
      detail: "Managers, validation and workflow rules"
    - name: "SQL Server"
      detail: "Operational data and stored procedures"
    - name: "Background work"
      detail: "Queued email, reminders and audit records"
results:
  heading: "Complete improvements, carefully tested."
  body: "Each change brings together updates to screens, APIs, business rules, databases, and messages. Automated tests cover the Angular application and .NET API, with input checks, consistent error handling, and settings for each environment."
  outcomes:
    - title: "Connected workflows"
      detail: "Manage inquiries, visits, bookings, events, approvals, and feedback together."
    - title: "Conflict prevention"
      detail: "Check availability to help prevent double bookings."
    - title: "Automated follow-up"
      detail: "Automatic messages and reminders help teams keep requests moving."
    - title: "A clear history"
      detail: "Keep the status, notes, and approval history of each request."
stack:
  - "Angular 19"
  - "ASP.NET Core 8"
  - "SQL Server"
  - "Hangfire"
  - "FullCalendar"
  - "AG Grid"
  - "FluentValidation"
  - "xUnit"
---
