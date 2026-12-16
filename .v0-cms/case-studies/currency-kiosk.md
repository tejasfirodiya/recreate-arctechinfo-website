---
title: "A resilient self-service currency kiosk"
cardTitle: "Building a resilient self-service currency kiosk"
summary: "A Windows-based kiosk guides customers through currency exchange, with connected tools for cash handling, maintenance, and central management."
lede: "Clear steps help customers exchange their money, while connected software helps support teams manage cash-handling devices and monitor kiosks centrally."
description: "How Arctech Info built software for a self-service currency kiosk, with clear customer steps and connected tools for support teams."
status: published
featured: true
order: 3
sector: "Financial technology"
focus: "Self-service kiosks · Hardware integration"
image: "/v0-cms/case-studies/changebox-kiosk.jpg"
imageAlt: "Changebox currency exchange kiosk beside a world map made of banknotes, with the line: one kiosk, 160+ currencies"
imageCaption: "Changebox states that the platform can recognise more than 30,000 coin and banknote types across 160+ currencies."
facts:
  - label: "Engagement"
    value: "Product & platform engineering"
  - label: "Runtime"
    value: "Windows edge + central services"
  - label: "Key constraint"
    value: "Unattended physical systems"
sections:
  - label: "Context"
    heading: "Turn overlooked currency into usable value."
    body: |-
      Changebox accepts coins and banknotes from more than 160 currencies, including many that are no longer in circulation. Customers can turn leftover travel money into local cash or donate its value to charity.

      Behind each simple transaction, the system needs to identify thousands of coin and banknote types, calculate their value, and manage the cash available for payout.
  - label: "Challenge"
    heading: "Software and hardware need to work together."
    body: |-
      The kiosk must check exchange rates, recognise money, calculate a payout from the cash available, dispense it, and print a receipt. It also needs to handle jams, low stock, connection delays, or customers leaving before they finish.

      Support teams need current information from each kiosk, secure maintenance tools, and a reliable way to send settings and software updates.
    items:
      - title: "Currency recognition at scale"
        detail: "Recognise and value thousands of local, foreign, and out-of-circulation coins and banknotes."
      - title: "Connection interruptions"
        detail: "Handle connection interruptions while exchanging information with the central system."
      - title: "Keeping kiosks running"
        detail: "Help field teams refill cash, investigate faults, and update software safely."
  - label: "Solution"
    heading: "Simple for customers. Practical for support teams."
    body: |-
      The kiosk guides customers from depositing money to checking its value, choosing a payout, and receiving a receipt. Configurable options include local cash, digital wallet credit, vouchers, and donations. The software also handles inactive sessions, maintenance, and interrupted transactions.

      Authorised staff can manage cash stock and cassettes through protected controls. Engineers can test device behaviour using simulators, so development can continue without a complete physical kiosk.
    items:
      - title: "Guided transactions"
        detail: "Guide customers in their language, with configurable payout choices and recovery from interruptions."
      - title: "Field servicing"
        detail: "Give authorised staff tools to manage stock, check startup progress, and review recorded activity."
      - title: "Central oversight"
        detail: "Share settings, exchange rates, kiosk status, transactions, and support information with the central system."
architecture:
  heading: "Local control, central oversight."
  body: "The customer application runs separately from hardware controls and message processing. Background services exchange updates with the central platform, where support teams can monitor and manage the kiosks."
  layers:
    - name: "Blazor kiosk UI"
      detail: "Hosted in a WinForms/WebView shell"
    - name: "Domain services"
      detail: "Transactions, payout, receipts and state"
    - name: "Device adapters"
      detail: "Physical hardware and simulators"
    - name: "Sync workers"
      detail: "Durable inbound and outbound messaging"
    - name: "Central platform"
      detail: "Configuration, inventory and operations"
results:
  heading: "Test what happens when something goes wrong."
  body: "Hardware simulators and desktop test tools let engineers check the software away from a physical kiosk. Automated tests, activity logs, status reporting, and update recovery tools help the team diagnose problems and maintain the kiosk and server software."
  outcomes:
    - title: "One kiosk experience"
      detail: "Customers exchange money while authorised staff use separate maintenance tools."
    - title: "Hardware that can be tested"
      detail: "Device simulators let engineers test cash-handling behaviour separately."
    - title: "Reliable updates"
      detail: "Background services exchange information with the central system."
    - title: "Getting back into service"
      detail: "Error reporting, status checks, and update recovery tools help restore service."
stack:
  - ".NET"
  - "Blazor"
  - "WinForms"
  - "Windows Services"
  - "ASP.NET Core"
  - "SQL Server"
  - "xUnit"
  - "Hardware simulators"
---
