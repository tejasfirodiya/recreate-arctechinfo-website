---
title: "From laboratory request to result, in one place"
summary: "Connected tools help people find laboratory instruments, request an analysis, get approval, and receive results."
lede: "For a major Government of India scientific research organisation, we connected the steps of requesting laboratory analysis: finding an instrument, submitting details, getting approval, scheduling work, and receiving results."
description: "How Arctech Info connected laboratory analysis requests, approvals, scheduling, and results for a Government of India research organisation."
status: published
featured: false
order: 5
sector: "Scientific research"
focus: "Facility operations · Workflow platform"
facts:
  - label: "Engagement"
    value: "Research-services platform"
  - label: "Users"
    value: "External requesters + internal teams"
  - label: "Platform"
    value: "ASP.NET Core + SQL Server"
sections:
  - label: "Challenge"
    heading: "Different instruments need different details."
    body: |-
      Requesting a laboratory analysis involves more than booking a time. People need to find the right instrument, choose the analysis, and provide the sample details that specialists need.

      Facility teams then check each request, approve or reject it, schedule the work, record costs, and share results. Different instruments and services need different questions, so one standard form is not enough.
    items:
      - title: "Forms for each instrument"
        detail: "Collect the sample details and analysis choices required for each instrument."
      - title: "Clear responsibilities"
        detail: "Help requesters, project leaders, reviewers, specialists, and administrators make and track decisions."
      - title: "A clear view of the work"
        detail: "Bring schedules, sample status, downtime, costs, documents, and reports into one place."
  - label: "Solution"
    heading: "Connected tools for requesters and facility staff."
    body: |-
      Arctech built two connected ASP.NET Core applications. External requesters can register, find instruments, complete the relevant forms, and manage their orders. They can also access documents, request support, and provide feedback.

      Facility staff use a separate application to review requests, schedule work, manage costs and transactions, and upload results. Email updates cover registration, decisions, schedule changes, proforma documents, completion, support, and feedback.
    items:
      - title: "Instrument discovery"
        detail: "Help people find the right facility, instrument, and analysis before they submit a request."
      - title: "Forms that fit the request"
        detail: "Use more than 60 instrument-specific form templates to collect the scientific details each service needs."
      - title: "Facility operations"
        detail: "Give staff tools to review work, manage schedules and costs, share results, and prepare reports."
architecture:
  heading: "Two applications working together."
  body: "Both applications use server-rendered pages and shared services to handle forms and decisions. SQL Server stores the information that connects requests with the facility team’s work."
  layers:
    - name: "Requester application"
      detail: "Discovery, requisitions, orders and documents"
    - name: "Workflow services"
      detail: "Facilities, instruments, users and decisions"
    - name: "SQL Server"
      detail: "Operational data and stored procedures"
    - name: "Operations application"
      detail: "Review, scheduling, costs and results"
    - name: "Outputs"
      detail: "PDFs, notifications and reporting"
results:
  heading: "Improving as laboratory needs change."
  body: |-
    The platform has grown through focused improvements to instrument forms, permissions, requests, emails, schedules, logbooks, reports, and document exports.

    The code separates business rules and data access, with validation and settings for development, staging, and production. This case study describes verified functionality; delivery methods, automated releases, and measured business results are not covered.
  outcomes:
    - title: "Connected workflow"
      detail: "Follow each request from finding an instrument to receiving results."
    - title: "Adaptable data capture"
      detail: "Collect the details each instrument needs through tailored forms."
    - title: "Workflow communication"
      detail: "Keep people informed about registration, decisions, schedule changes, and completion."
    - title: "A clear view of the work"
      detail: "Help staff review schedules, samples, status, logbooks, and equipment use."
stack:
  - ".NET 7"
  - "ASP.NET Core Razor Pages"
  - "Entity Framework Core"
  - "SQL Server"
  - "ASP.NET Core Identity"
  - "AutoMapper"
  - "Serilog"
  - "PDF generation"
---
