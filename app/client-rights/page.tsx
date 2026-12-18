import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/seo";
import { LICENSE_AGENCY, LICENSE_LOOKUP_URL, LICENSE_NUMBER, LICENSE_TYPE } from "@/lib/license";

export const metadata: Metadata = pageMetadata({
  title: "Client Rights & Grievance Procedure",
  description:
    "The Teen Harbor Behavioral Health Client and Parent/Legal Guardian Bill of Rights, grievance procedure, and external complaint resources.",
  path: "/client-rights",
});

const h2 = "text-2xl font-semibold text-slate-800 mt-12 mb-4";
const h3 = "text-lg font-semibold text-slate-800 mt-8 mb-3";
const p = "text-slate-600 mb-4 leading-relaxed";
const link = "text-[#32A5DA] hover:underline break-words";

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc pl-6 space-y-2 text-slate-600 mb-6 leading-relaxed">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

const CLIENT_RIGHTS: { heading: string; items: string[] }[] = [
  {
    heading: "Dignity, Respect, and Safety",
    items: [
      "Be treated with dignity, respect, compassion, and consideration.",
      "Receive services without discrimination based on race, ethnicity, religion, disability, sex, sexual orientation, gender identity, gender expression, national origin, or other legally protected characteristics.",
      "Live in a safe, healthy, comfortable, and appropriately furnished environment.",
      "Be free from physical, emotional, verbal, and sexual abuse, neglect, exploitation, intimidation, humiliation, threats, and harassment.",
      "Be free from corporal punishment, punitive isolation, unlawful restraint, and other prohibited disciplinary practices.",
      "Be free from unreasonable interference with eating, sleeping, toileting, hydration, and other basic needs.",
      "Report suspected abuse, neglect, or violations of personal rights without fear of retaliation.",
    ],
  },
  {
    heading: "Personal Care and Living Environment",
    items: [
      "Receive nutritious meals, snacks, and adequate drinking water.",
      "Receive appropriate clothing, bedding, hygiene products, and personal care supplies.",
      "Have access to clean and sanitary bathroom and shower facilities.",
      "Have reasonable privacy when bathing, dressing, toileting, and attending to personal hygiene.",
      "Possess and use personal belongings, subject to lawful and individualized safety restrictions.",
      "Have reasonable access to personal storage space.",
      "Participate in age-appropriate recreational, physical, educational, and social activities.",
      "Participate in religious or spiritual activities of their choosing, or decline participation.",
      "Receive adequate rest and sleep.",
    ],
  },
  {
    heading: "Treatment and Healthcare",
    items: [
      "Receive individualized, medically and clinically appropriate treatment.",
      "Participate in the development, review, and modification of their treatment plan.",
      "Receive understandable information regarding their diagnosis, treatment goals, medications, anticipated benefits, risks, and available alternatives.",
      "Ask questions and express concerns regarding treatment.",
      "Receive appropriate medical, dental, psychiatric, and behavioral healthcare.",
      "Receive medications safely and in accordance with applicable laws and authorized medical orders.",
      "Be free from medication administered for punishment, staff convenience, or unlawful behavioral control.",
      "Participate in decisions regarding treatment and exercise applicable consent and refusal rights consistent with California law.",
      "Receive appropriate discharge planning, referrals, and continuity-of-care recommendations.",
      "Receive reasonable accommodations for disabilities, communication needs, and language barriers.",
    ],
  },
  {
    heading: "Privacy and Confidentiality",
    items: [
      "Have personal, medical, and treatment information protected in accordance with applicable state and federal confidentiality laws.",
      "Receive information regarding how protected health information may be used or disclosed.",
      "Have reasonable privacy during treatment sessions, healthcare appointments, and personal communications.",
      "Access records as permitted by applicable law.",
      "Be informed of the limits of confidentiality, including mandated reporting and safety-related disclosures.",
      "Be informed of applicable facility monitoring and surveillance practices.",
    ],
  },
  {
    heading: "Communication and Family Involvement",
    items: [
      "Maintain appropriate contact with parents, legal guardians, family members, and other authorized support persons.",
      "Receive visitors and participate in family involvement consistent with applicable law, court orders, and lawful individualized restrictions.",
      "Send and receive unopened correspondence as protected by applicable law.",
      "Have access to telephone communications in accordance with applicable personal rights requirements.",
      "Communicate privately with authorized advocates, attorneys, social workers, licensing representatives, and other legally protected contacts.",
      "Participate in family therapy and family-related treatment activities when clinically appropriate.",
    ],
  },
  {
    heading: "Education and Personal Development",
    items: [
      "Receive educational services appropriate to their age, abilities, and educational needs.",
      "Participate in educational planning and receive applicable educational accommodations.",
      "Have opportunities to develop independent living skills, healthy relationships, emotional regulation, and personal interests.",
      "Receive encouragement and support toward personal treatment and developmental goals.",
    ],
  },
  {
    heading: "Advocacy and Grievances",
    items: [
      "Be informed of personal rights upon admission and throughout treatment.",
      "Receive a written copy of these rights and grievance procedures.",
      "Ask questions, express dissatisfaction, and make recommendations regarding services.",
      "File a grievance verbally, in writing, electronically, or anonymously.",
      "Receive assistance in preparing or submitting a grievance.",
      "Contact outside regulatory agencies directly without first completing the facility’s internal grievance process.",
      "Be free from retaliation, intimidation, discrimination, punishment, or reduction in services for exercising personal rights or filing a complaint.",
    ],
  },
];

const EXTERNAL_AGENCIES: {
  name: string;
  lines: string[];
  phone?: string;
  phoneLabel?: string;
  email?: string;
  website?: { label: string; href: string };
}[] = [
  {
    name: "California Department of Social Services (CDSS)",
    lines: ["Community Care Licensing Division"],
    phone: "1-844-538-8766",
    phoneLabel: "Complaint Hotline",
    email: "letusno@dss.ca.gov",
    website: { label: "www.cdss.ca.gov", href: "https://www.cdss.ca.gov" },
  },
  {
    name: "California Office of the Foster Care Ombudsperson",
    lines: ["For youth in foster care and individuals advocating on their behalf."],
    phone: "1-877-846-1602",
    email: "fosteryouthhelp@dss.ca.gov",
    website: { label: "fosteryouthhelp.ca.gov", href: "https://fosteryouthhelp.ca.gov" },
  },
  {
    name: "The Joint Commission",
    lines: [
      "Office of Quality and Patient Safety",
      "Patient safety and quality-of-care concerns may be submitted through:",
    ],
    website: { label: "www.jointcommission.org", href: "https://www.jointcommission.org" },
  },
  {
    name: "Disability Rights California",
    lines: ["Advocacy and assistance regarding disability-related rights."],
    phone: "1-800-776-5746",
    website: { label: "www.disabilityrightsca.org", href: "https://www.disabilityrightsca.org" },
  },
  {
    name: "California Department of Managed Health Care",
    lines: [
      "For applicable health plan complaints, treatment authorization concerns, and coverage disputes.",
    ],
    phone: "1-888-466-2219",
    website: { label: "www.dmhc.ca.gov", href: "https://www.dmhc.ca.gov" },
  },
  {
    name: "Emergency Services",
    lines: [],
    phone: "911",
  },
];

const tel = (n: string) => `tel:${n.replace(/[^0-9]/g, "")}`;

export default function ClientRightsPage() {
  return (
    <div className="bg-slate-50 min-h-screen pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-5">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-slate-100">
          <p className="text-sm font-semibold uppercase tracking-wider text-[#32A5DA] mb-3">
            Teen Harbor Behavioral Health
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">
            Client and Parent/Legal Guardian Bill of Rights &amp; Grievance Procedure
          </h1>
          <div className="mb-10 p-5 bg-slate-50 rounded-xl border border-slate-100 text-slate-700 space-y-1">
            <p>
              <span className="font-semibold">Facility License Number:</span> {LICENSE_NUMBER} (
              {LICENSE_AGENCY} {LICENSE_TYPE}) ·{" "}
              <a
                href={LICENSE_LOOKUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                Verify license
              </a>
            </p>
            <p>
              <span className="font-semibold">Website:</span>{" "}
              <a href="https://www.teenharbor.com" className={link}>
                www.teenharbor.com
              </a>
            </p>
          </div>

          {/* 1 */}
          <h2 className={h2}>1. Statement of Rights</h2>
          <p className={p}>
            Teen Harbor Behavioral Health is committed to providing a safe, supportive, respectful,
            and therapeutic environment for every adolescent receiving residential treatment. All
            clients shall be informed of their personal rights in a manner appropriate to their age,
            developmental level, language, and individual needs.
          </p>
          <p className={p}>
            These rights shall be respected throughout treatment and shall not be withheld as
            punishment, retaliation, or a means of behavioral control.
          </p>

          {/* 2 */}
          <h2 className={h2}>2. Client Personal Rights</h2>
          <p className={p}>
            Every client receiving services at Teen Harbor Behavioral Health has the right to:
          </p>
          {CLIENT_RIGHTS.map((group) => (
            <section key={group.heading}>
              <h3 className={h3}>{group.heading}</h3>
              <List items={group.items} />
            </section>
          ))}

          {/* 3 */}
          <h2 className={h2}>3. Additional Rights of Youth in Foster Care</h2>
          <p className={p}>
            Clients placed through the foster care or juvenile dependency system retain all
            applicable rights under California Welfare and Institutions Code Section 16001.9 and
            other applicable laws.
          </p>
          <p className={p}>These rights include, as applicable:</p>
          <List
            items={[
              "Maintaining contact with siblings, family members, social workers, attorneys, and authorized advocates.",
              "Accessing the California Foster Care Ombudsperson.",
              "Participating in case planning and applicable court proceedings.",
              "Receiving appropriate educational support and placement information.",
              "Maintaining personal belongings and accessing age-appropriate activities.",
              "Receiving information about their placement, legal rights, and available advocacy resources.",
            ]}
          />
          <p className={p}>
            Applicable foster youth rights shall be provided separately in their required form and
            reviewed with eligible clients.
          </p>

          {/* 4 */}
          <h2 className={h2}>4. Parent and Legal Guardian Rights</h2>
          <p className={p}>
            Parents and legal guardians, consistent with their legal authority, applicable court
            orders, and the client’s confidentiality and consent rights, have the right to:
          </p>
          <List
            items={[
              "Be treated with dignity, professionalism, and respect.",
              "Receive information regarding facility services, admission requirements, program expectations, and treatment philosophy.",
              "Receive information regarding applicable fees, insurance coverage, financial responsibilities, and billing practices.",
              "Participate in treatment planning, family therapy, and discharge planning as appropriate.",
              "Receive reasonable updates regarding their child’s treatment progress and general well-being.",
              "Be notified of significant medical concerns, emergencies, and reportable incidents as required by law.",
              "Communicate with appropriate members of the treatment team.",
              "Ask questions regarding treatment recommendations, medications, and program decisions.",
              "Receive information regarding applicable consent requirements.",
              "Request access to records as permitted by law.",
              "Receive information regarding visitation, telephone communication, and family participation.",
              "Express concerns, request administrative review, and file grievances without retaliation against themselves or their child.",
              "Contact licensing agencies, regulatory authorities, and other appropriate outside organizations directly.",
            ]}
          />
          <p className={p}>
            Parent and guardian access to information and participation shall be consistent with
            California minor consent laws, confidentiality requirements, legal custody arrangements,
            and applicable court orders.
          </p>

          {/* 5 */}
          <h2 className={h2} id="grievance-policy">
            5. Grievance Policy
          </h2>
          <p className={p}>
            Teen Harbor Behavioral Health encourages clients, parents, legal guardians, and
            authorized representatives to communicate concerns regarding treatment, safety, staff
            conduct, facility operations, personal rights, billing, or any other aspect of services.
          </p>
          <p className={p}>
            A grievance may be submitted at any time. Clients and families are not required to
            attempt informal resolution before submitting a formal grievance or contacting an
            outside agency.
          </p>
          <p className={p}>
            Submitting a grievance shall not negatively affect a client’s treatment, placement,
            privileges, discharge planning, or access to services.
          </p>

          {/* 6 */}
          <h2 className={h2}>6. How to File a Grievance</h2>
          <p className={p}>A grievance may be submitted through any of the following methods:</p>
          <List
            items={[
              "Verbally to any staff member.",
              "Directly to the Administrator, Clinical Director, or Chief Operating Officer.",
              "By completing a Client/Parent Grievance Form.",
              "By submitting a written statement.",
              "By telephone or email.",
              "Anonymously through the facility’s designated grievance submission process.",
              "Directly to an appropriate outside regulatory or advocacy agency.",
            ]}
          />
          <p className={p}>
            Staff shall assist any client who requires help completing or submitting a grievance.
          </p>
          <div className="my-6 p-6 bg-[#E8F3FC] rounded-xl border border-slate-200">
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-3">
              Primary Administrative Grievance Contact
            </p>
            <p className="font-semibold text-slate-900">Paige Williamson</p>
            <p className="text-slate-700">Chief Operating Officer</p>
            <p className="text-slate-700 mb-3">Teen Harbor Behavioral Health</p>
            <p className="text-slate-700">
              Direct Phone:{" "}
              <a href={tel("(559) 589-5825")} className={link}>
                (559) 589-5825
              </a>
            </p>
            <p className="text-slate-700">
              Email:{" "}
              <a href="mailto:paige@teenharbor.com" className={link}>
                paige@teenharbor.com
              </a>
            </p>
          </div>
          <p className={p}>
            If a grievance involves the Chief Operating Officer, the individual may contact the
            Chief Executive Officer, another designated administrator, or an outside regulatory
            agency.
          </p>

          {/* 7 */}
          <h2 className={h2}>7. Grievance Review and Resolution</h2>
          <p className={p}>Teen Harbor Behavioral Health shall follow the process below:</p>
          <h3 className={h3}>Step 1: Receipt and Documentation</h3>
          <p className={p}>
            All grievances shall be documented and forwarded to the appropriate administrator.
            Verbal grievances shall be accepted and documented by staff.
          </p>
          <h3 className={h3}>Step 2: Acknowledgment</h3>
          <p className={p}>
            The facility shall make reasonable efforts to acknowledge receipt of a grievance within
            two business days when contact information is available.
          </p>
          <h3 className={h3}>Step 3: Investigation</h3>
          <p className={p}>
            The designated administrator shall conduct an impartial review, which may include
            interviews, record review, and consultation with appropriate personnel.
          </p>
          <p className={p}>
            Whenever possible, the grievance shall be reviewed by an individual who is not the
            subject of the complaint.
          </p>
          <h3 className={h3}>Step 4: Resolution</h3>
          <p className={p}>
            The facility shall make reasonable efforts to provide a written response within seven
            business days. If additional time is necessary, the complainant shall be informed of the
            anticipated completion date when contact information is available.
          </p>
          <p className={p}>The response shall include, as appropriate:</p>
          <List
            items={[
              "A summary of the concern.",
              "The outcome of the review.",
              "Corrective actions or resolution, when applicable and legally permissible.",
              "Information regarding further review or external reporting options.",
            ]}
          />
          <h3 className={h3}>Step 5: Further Review</h3>
          <p className={p}>
            If the complainant is dissatisfied with the resolution, they may request further
            administrative review or contact an appropriate outside agency.
          </p>
          <p className={p}>
            These internal timelines shall not delay emergency intervention, mandated reporting,
            licensing notifications, or any legally required action.
          </p>

          {/* 8 */}
          <h2 className={h2}>8. Immediate Safety Concerns</h2>
          <p className={p}>
            Complaints involving suspected abuse, neglect, exploitation, threats, serious personal
            rights violations, or immediate safety concerns shall be addressed promptly.
          </p>
          <p className={p}>
            Teen Harbor Behavioral Health shall comply with applicable mandated reporting
            requirements and licensing incident reporting obligations.
          </p>
          <p className={`${p} font-semibold text-slate-800`}>
            Individuals experiencing an immediate emergency should call{" "}
            <a href="tel:911" className={link}>
              911
            </a>
            .
          </p>

          {/* 9 */}
          <h2 className={h2} id="external-resources">
            9. External Complaint and Advocacy Resources
          </h2>
          <p className={p}>
            Clients, parents, and legal guardians may contact the following agencies directly
            without notifying Teen Harbor Behavioral Health or completing the internal grievance
            process.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 my-6">
            {EXTERNAL_AGENCIES.map((a) => (
              <div key={a.name} className="p-5 rounded-xl border border-slate-200 bg-slate-50">
                <p className="font-semibold text-slate-900 mb-1">{a.name}</p>
                {a.lines.map((l) => (
                  <p key={l} className="text-sm text-slate-600">
                    {l}
                  </p>
                ))}
                <div className="mt-2 space-y-0.5 text-sm text-slate-700">
                  {a.phone && (
                    <p>
                      {a.phoneLabel ?? "Phone"}:{" "}
                      <a href={tel(a.phone)} className={link}>
                        {a.phone}
                      </a>
                    </p>
                  )}
                  {a.email && (
                    <p>
                      Email:{" "}
                      <a href={`mailto:${a.email}`} className={link}>
                        {a.email}
                      </a>
                    </p>
                  )}
                  {a.website && (
                    <p>
                      Website:{" "}
                      <a
                        href={a.website.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={link}
                      >
                        {a.website.label}
                      </a>
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* 10 */}
          <h2 className={h2}>10. Protection Against Retaliation</h2>
          <p className={p}>
            Teen Harbor Behavioral Health strictly prohibits retaliation against any client, parent,
            legal guardian, employee, or other individual who raises a concern, reports suspected
            misconduct, files a grievance, or participates in an investigation.
          </p>
          <p className={p}>
            No client shall lose services, privileges, visitation rights, or other legally protected
            rights as retaliation for submitting a complaint.
          </p>
          <p className={p}>Suspected retaliation shall be investigated and addressed promptly.</p>

          {/* 11 */}
          <h2 className={h2}>11. Restrictions of Personal Rights</h2>
          <p className={p}>
            Personal rights shall not be restricted for staff convenience, punishment, retaliation,
            or routine behavioral management.
          </p>
          <p className={p}>
            Any restriction permitted by law must be individualized, justified, appropriately
            authorized, documented, monitored, and reviewed in accordance with applicable regulatory
            requirements.
          </p>
          <p className={p}>
            Rights that are legally protected from restriction shall not be limited under any
            circumstances except as expressly permitted by law.
          </p>

          {/* 12 */}
          <h2 className={h2}>12. Acknowledgment of Receipt</h2>
          <p className={p}>By signing below, I acknowledge that:</p>
          <List
            items={[
              "I have received a copy of the Client and Parent/Legal Guardian Bill of Rights and Grievance Procedure.",
              "My rights and the grievance process have been explained to me in a manner I can understand.",
              "I have been provided an opportunity to ask questions.",
              "I understand how to submit a grievance internally and externally.",
              "I understand that I may exercise my rights without fear of retaliation.",
              "I understand that my signature acknowledges receipt and does not waive any legal or personal rights.",
            ]}
          />
          <p className="mt-6 p-5 bg-slate-50 rounded-xl border border-slate-100 text-slate-600 italic leading-relaxed">
            This acknowledgment is reviewed with staff and signed by the client and parent/legal
            guardian during admission.
          </p>
        </div>
      </div>
    </div>
  );
}
