// src/data/somsData.ts
export type ResourceLink = { label: string; url: string; note?: string };
export type DocListItem = { title: string; body?: string };

export type SystemSection = {
  heading: string;
  body?: string;
  list?: DocListItem[];
  note?: string;
};

export type RevisionRow = {
  rev: string;
  description: string;
  date: string;
  lead: string;
  owner: string;
};

export type ElementDef = {
  id: string;
  number: number;
  name: string;
};

export type SystemDef = {
  elementId: string;
  id: string; // "10-2"
  title: string;
  summary: string;
  documents: ResourceLink[];
  sections: SystemSection[];
  revisionRecord: RevisionRow[];
};

export const SOMS = {
  orgName: "Seplat Energy",
  appName: "SOMS",
  directoryTitle: "SOMS Elements",
  directorySubtitle: "Select an Element to view its Systems. Select a System to view content and documents.",

  // Keep your 12 element structure (uniform app),
  // but system titles are updated using the framework image list where applicable.
  elements: [
    { id: "1", number: 1, name: "Leadership" },
    { id: "2", number: 2, name: "Risk Management" },
    { id: "3", number: 3, name: "Design, Construction & Start-up Readiness" },
    { id: "4", number: 4, name: "Information Management" },
    { id: "5", number: 5, name: "Personnel Selection, Competency & Enablement" },
    { id: "6", number: 6, name: "Asset Operation & Maintenance" },
    { id: "7", number: 7, name: "Management of Change" },
    { id: "8", number: 8, name: "Contractor Management" },
    { id: "9", number: 9, name: "Incident Management & Learnings Adoption" },
    { id: "10", number: 10, name: "Emergency Preparedness & Response" },
    { id: "11", number: 11, name: "Effectiveness Monitoring & Performance" },
    { id: "12", number: 12, name: "Standards & Excellence" },
  ] satisfies ElementDef[],

  systems: [
    // Element 1 (framework image)
    makeSystem("1", "1-1", "Leadership & Commitment", "Leadership direction, objectives, governance, and accountabilities."),
    makeSystem("1", "1-2", "Co-Venturer Risk Management", "Alignment with JV partners on risk decisions, controls, and interfaces."),

    // Element 2 (framework image)
    makeSystem("2", "2-1", "Risk Assessment and Management", "Structured identification, assessment, and treatment of operational risks."),

    // Element 3 (mapped to framework themes that fit this element)
    // makeSystem("3", "3-1", "Design Standards and Deviations Management", "Design governance, approvals, and controlled deviations from standards."),
    // makeSystem("3", "3-2", "Project Execution Excellence", "Project delivery assurance from concept through commissioning."),
    // makeSystem("3", "3-3", "Quality Management", "Quality planning, verification, NCR handling, and continuous improvement."),

    // Element 4 (framework image includes Information Management as 6-8, but we keep it here)
    makeSystem("4", "4-1", "Information Management", "Document control, records, data quality, and retention for operational integrity."),

    // Element 5 (framework image)
    makeSystem("5", "5-1", "People and Competency Management", "Role requirements, competency assurance, training, and onboarding."),
    makeSystem("5", "5-2", "Occupational Health / Industrial Hygiene Management", "Exposure control, monitoring, and occupational health programmes."),
    makeSystem("5", "5-3", "Security Management", "Security risk controls, incident response, and critical asset protection."),
    makeSystem("5", "5-4", "Personnel Safety Management", "Safety procedures, permits, PPE, and hazard management expectations."),

    // Element 6 (framework image)
    makeSystem("6", "6-1", "Operating and Maintenance Procedures", "Standard operating procedures and maintenance work control."),
    makeSystem("6", "6-2", "Asset Integrity Management", "Integrity strategy, inspection, assurance, and barrier health."),
    makeSystem("6", "6-3", "Wells Management", "Well lifecycle governance, well integrity, and operational controls."),
    makeSystem("6", "6-4", "Work Execution Management", "Planning, permits, isolations, SIMOPS, and execution controls."),
    makeSystem("6", "6-5", "Project Execution Excellence", "Consistent execution model, assurance gates, and delivery reporting."),

    // Element 7 (framework image)
    makeSystem("7", "7-1", "Management of Change", "Formal evaluation and approval of changes to people, process, plant, and procedures."),

    // Element 8 (framework image shows Contractor Management)
    makeSystem("8", "8-1", "Contractor Management", "Contractor selection, mobilisation, performance assurance, and oversight."),

    // Element 9 (framework image)
    makeSystem("9", "9-1", "Incident Management & Learnings Adoption", "Reporting, investigation, actions, and sustained learning adoption."),

    // Element 10 (framework image)
    makeSystem("10", "10-1", "Community Risk Management", "Community interface risks, engagement controls, and escalation pathways."),
    system10_2(), // keep your richer real content

    // Element 11 (framework image)
    makeSystem("11", "11-1", "Standards, Assurance & Continuous Improvement", "Assurance activities, audits, actions, and continuous improvement reporting."),

    // Element 12 (keep as an app element, placeholder system)
    makeSystem("12", "12-1", "Standards & Excellence", "Cross-cutting standards adoption, excellence practices, and performance benchmarking."),
  ] satisfies SystemDef[],
} as const;

function makeSystem(elementId: string, id: string, title: string, summary: string): SystemDef {
  const systemDoc = `SOMS ${id} System Document`;
  const protocolDoc = `SOMS ${id} System Protocol`;

  return {
    elementId,
    id,
    title,
    summary,
    documents: [
      { label: `${systemDoc}.docx`, url: "#", note: "Open the controlled system document" },
      { label: `${protocolDoc}.docx`, url: "#", note: "Open the working protocol and guidance" },
      { label: `${id} Evidence Checklist.xlsx`, url: "#", note: "Minimum evidence set for reviews" },
      { label: `${id} Measures Pack.pptx`, url: "#", note: "KPIs, targets, definitions" },
    ],
    sections: [
      {
        heading: "Scope and Objectives",
        body:
          "Defines the minimum requirements, interfaces, and evidence needed to consistently meet corporate expectations. Applies to relevant teams, sites, and contractors where applicable.",
      },
      {
        heading: "Key Requirements",
        list: [
          { title: "Governance and accountability", body: "Clear ownership, defined roles, and approval authority." },
          { title: "Planning and execution controls", body: "Work is planned, reviewed, and executed using agreed controls." },
          { title: "Verification and evidence", body: "Evidence is captured, stored, and reviewable during ARMS and audits." },
        ],
      },
      {
        heading: "Verification and Measurement",
        list: [
          { title: "Completion of required reviews vs plan (M)", body: "Track completion rate and overdue items." },
          { title: "Open actions ageing (M)", body: "Monitor ageing and closure quality of actions." },
          { title: "Conformance findings (V)", body: "Trend findings and repeat issues to drive improvement." },
        ],
        note: "Use the evidence checklist to standardise what reviewers expect to see.",
      },
      {
        heading: "Roles and Interfaces",
        body:
          "System Owner stewards performance and resources. System Lead maintains the system content and supports users. Interfaces are managed with upstream/downstream systems to avoid gaps and duplication.",
      },
    ],
    revisionRecord: [
      { rev: "0", description: "Initial release", date: "Apr 2025", lead: "System Lead", owner: "System Owner" },
      { rev: "1", description: "Annual review update pending", date: "", lead: "", owner: "" },
    ],
  };
}

function system10_2(): SystemDef {
  return {
    elementId: "10",
    id: "10-2",
    title: "Emergency Preparedness & Response Management",
    summary:
      "Applicable across all Seplat organizations. Defines objectives, expectations, procedures, resources, and measures for emergency preparedness and response.",
    documents: [
      { label: "SOMS 10-2 System Document.docx", url: "#", note: "Controlled document" },
      { label: "SOMS 10-2 System protocol.docx", url: "#", note: "Protocol and working guidance" },
      { label: "Emergency Drill Schedule.xlsx", url: "#", note: "Planned drills and exercise cadence" },
      { label: "Lessons Learned Register.xlsx", url: "#", note: "Actions and learning adoption" },
    ],
    sections: [
      {
        heading: "Scope and Objectives",
        body:
          "SOMS System 10-2 Emergency Preparedness & Response Management is part of OIMS Element 10, Emergency Preparedness & Response. This system is applicable across all Seplat organizations. Consistent with the Corporate OIMS Framework, the System objective is to meet the Corporate OIMS Expectations.",
      },
      {
        heading: "Corporate Expectations",
        list: [
          {
            title: "Expectation 10.1 Emergency Preparedness Plans",
            body:
              "Develop and maintain emergency response plans, ensuring readiness through structured training and drills.",
          },
          {
            title: "Expectation 10.4 Regulatory & Compliance Adherence",
            body:
              "Ensure emergency response and stakeholder engagement align with regulations and best practices.",
          },
          {
            title: "Expectation 10.5 Evaluation & Continuous Improvement",
            body:
              "Conduct regular assessments, audits, and lessons-learned exercises to refine preparedness.",
          },
        ],
        note: "The system interface table in System 1-1 describes interfaces between upstream systems.",
      },
      {
        heading: "Processes and Procedures",
        list: [
          { title: "Emergency Preparedness & Response Manual" },
          { title: "Wells Emergency Preparedness and Response Manual" },
        ],
      },
      {
        heading: "Verification and Measurement",
        list: [
          { title: "Emergency response plans in place, updated, and approved (M)" },
          { title: "Percentage of ER personnel trained and certified where required (M)" },
          { title: "ER equipment inspections and tests completed and documented (V)" },
          { title: "Drills/exercises completed vs plan (M)" },
          { title: "Overdue action items from drills/incidents (M)" },
        ],
      },
      {
        heading: "Feedback and Improvement Mechanisms",
        body:
          "System Lead undertakes periodic status and effectiveness reviews. Actions from ARMS, assessments, drills, and incidents are stewarded and closed out with evidence.",
      },
    ],
    revisionRecord: [
      { rev: "0", description: "Initial Release", date: "Apr 2025", lead: "Collins Ijeoma", owner: "John Itsueli" },
      { rev: "1", description: "Update pending", date: "", lead: "", owner: "" },
    ],
  };
}

export function getElement(elementId: string): ElementDef | undefined {
  return SOMS.elements.find((e) => e.id === String(elementId));
}

export function getSystemsForElement(elementId: string): SystemDef[] {
  return SOMS.systems
    .filter((s) => s.elementId === String(elementId))
    .sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));
}

export function getSystem(elementId: string, systemId: string): SystemDef | undefined {
  return SOMS.systems.find((s) => s.elementId === String(elementId) && s.id === String(systemId));
}
