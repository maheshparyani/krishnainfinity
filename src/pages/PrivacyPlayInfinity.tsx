import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield } from "lucide-react";

const introduction = [
  "This Privacy Policy explains how PLAY INFINITY (\"PLAY INFINITY\", \"we\", \"us\", or \"our\") collects, uses, stores, protects, and otherwise processes information when you use the PLAY INFINITY mobile application, website, games, tournaments, features, services, and related platforms (collectively, the \"Platform\").",
  "By accessing or using PLAY INFINITY, you acknowledge that you have read and understood this Privacy Policy. If you do not agree with the practices described in this Privacy Policy, please do not use the Platform.",
  "This Privacy Policy should be read together with our Terms & Conditions, Tournament Rules, and any other rules or notices displayed within the Platform."
];

const sections = [
  {
    "title": "1. About PLAY INFINITY",
    "blocks": [
      "PLAY INFINITY is a gaming platform that may provide multiple forms of entertainment, including:",
      "- Practice games;\n- Adventure games and levels;\n- Competitive tournaments;\n- Custom tournament creation and participation;\n- Leaderboards and rankings;\n- Virtual coins, diamonds, points, and other in-app items;\n- Rewarded advertisements;\n- Promotional rewards and eligible tournament prizes;\n- In-app purchases and other optional paid features.",
      "Features may be introduced, modified, suspended, or removed from time to time."
    ]
  },
  {
    "title": "2. Information We May Collect",
    "blocks": [
      "Depending on how you use PLAY INFINITY, we may collect or receive the following categories of information.",
      "2.1 Account and Profile Information",
      "If you create an account or provide profile information, we may collect information such as:",
      "- Player name or username;\n- Profile information;\n- Account identifier;\n- Email address or other contact information, where provided;\n- Profile picture or avatar, where applicable;\n- Login and authentication information handled through supported authentication providers.",
      "We collect only information reasonably necessary for providing and managing your account and the Platform.",
      "2.2 Gameplay Information",
      "When you play PLAY INFINITY, we may collect information relating to your use of the games, including:",
      "- Games played;\n- Scores;\n- Best scores;\n- Practice performance;\n- Levels completed;\n- Game progress;\n- Attempts or matches played;\n- Tournament participation;\n- Tournament rankings;\n- Leaderboard position;\n- Tournament points;\n- Rewards or prizes associated with your account;\n- Custom tournament participation;\n- Gameplay-related events and statistics.",
      "This information helps us provide gameplay functionality, maintain rankings, improve game balance, prevent abuse, and operate tournaments.",
      "2.3 Tournament Information",
      "If you participate in tournaments or create or join custom tournaments, we may process information such as:",
      "- Tournament identifier;\n- Player identifier;\n- Tournament participation history;\n- Scores and points;\n- Ranking and leaderboard information;\n- Match or attempt records;\n- Tournament eligibility information;\n- Custom tournament settings;\n- Join codes or room information;\n- Prize or reward eligibility information.",
      "Some tournament information may be displayed publicly or to other participants, such as a username, score, rank, or leaderboard position.",
      "You should avoid entering personal or sensitive information into publicly visible player names, tournament names, descriptions, or other user-facing fields.",
      "2.4 Device and Technical Information",
      "We may automatically receive certain technical information when you use the Platform, including, where applicable:",
      "- Device type and model;\n- Operating system and version;\n- App version;\n- IP address;\n- Approximate location derived from technical information, where applicable;\n- Language and regional settings;\n- Device identifiers or advertising identifiers, where permitted;\n- Network information;\n- Crash reports;\n- Error logs;\n- Performance information;\n- Security and fraud-prevention signals.",
      "This information helps us maintain security, diagnose technical problems, improve performance, and understand how the Platform is used.",
      "2.5 Advertising and Analytics Information",
      "PLAY INFINITY may use third-party advertising and analytics services.",
      "Depending on the services implemented in the Platform, these providers may process information such as:",
      "- Advertising identifiers;\n- Device and app information;\n- Approximate location;\n- Advertising interactions;\n- App usage events;\n- Diagnostic information;\n- Performance information.",
      "These services may be used to display advertisements, including rewarded advertisements, measure advertising performance, prevent fraudulent activity, and improve the Platform.",
      "The specific third-party services used by PLAY INFINITY may change over time.",
      "2.6 Purchase and Transaction Information",
      "PLAY INFINITY may offer optional in-app purchases or other paid digital features.",
      "Where purchases are processed through third-party app stores or payment providers, payment credentials such as complete card numbers may be processed directly by those providers rather than stored by PLAY INFINITY.",
      "We may receive limited transaction information necessary to:",
      "- Confirm a purchase;\n- Provide purchased digital features;\n- Maintain purchase history;\n- Handle refunds or support requests;\n- Prevent fraud;\n- Resolve transaction disputes.",
      "Virtual coins, diamonds, or other digital items displayed within PLAY INFINITY are in-app digital items and do not represent cash, bank deposits, investments, or ownership of real-world financial assets.",
      "Unless expressly stated otherwise in official rules, such virtual items cannot be withdrawn or exchanged for cash."
    ]
  },
  {
    "title": "3. How We Use Information",
    "blocks": [
      "We may use information collected through the Platform for purposes including:",
      "1. Providing and operating PLAY INFINITY;\n2. Creating and managing player accounts;\n3. Saving gameplay progress;\n4. Recording scores and achievements;\n5. Operating tournaments and leaderboards;\n6. Enabling users to create and join custom tournaments;\n7. Delivering eligible rewards and prizes;\n8. Detecting cheating, manipulation, abuse, bots, or fraudulent activity;\n9. Protecting the integrity and security of the Platform;\n10. Providing customer support;\n11. Diagnosing crashes, bugs, errors, and technical problems;\n12. Improving game performance and user experience;\n13. Understanding how players use different features;\n14. Providing advertisements and measuring advertising performance;\n15. Processing and verifying optional purchases;\n16. Communicating important service-related information;\n17. Complying with applicable legal and regulatory obligations;\n18. Protecting our rights, users, systems, and property; and\n19. Any other purpose disclosed to you at the time information is collected or as otherwise permitted by applicable law.",
      "We do not intend to use personal information for purposes materially incompatible with the purposes disclosed to you without an appropriate legal basis or notice where required by applicable law."
    ]
  },
  {
    "title": "4. Legal Basis for Processing",
    "blocks": [
      "Where applicable, we process personal data based on one or more legally permitted grounds, including:",
      "- Your consent;\n- Providing or maintaining the services you request;\n- Compliance with applicable legal obligations;\n- Prevention of fraud, abuse, cheating, and security incidents;\n- Other legitimate or legally permitted purposes under applicable law.",
      "Where processing requires your consent, you may have rights to withdraw consent subject to applicable law and the consequences of doing so.",
      "Withdrawal of consent may affect our ability to provide certain features or services where the relevant information is necessary for those features."
    ]
  },
  {
    "title": "5. Leaderboards, Rankings and Competitive Integrity",
    "blocks": [
      "PLAY INFINITY may maintain leaderboards, rankings, scores, achievements, and tournament statistics.",
      "Because these systems depend on software, network communication, third-party services, and automated processing, technical errors, synchronization issues, delayed updates, incorrect submissions, or other discrepancies may occasionally occur.",
      "We make reasonable efforts to maintain accurate scores, rankings, player records, and tournament information and to protect the Platform against cheating, manipulation, unauthorized access, and fraudulent activity.",
      "However, PLAY INFINITY does not guarantee that every displayed score, ranking, statistic, or leaderboard position will always be completely error-free or immediately synchronized.",
      "Where a discrepancy is identified, PLAY INFINITY may investigate and, where appropriate, correct, modify, invalidate, or remove affected records.",
      "The detailed rules governing tournament scoring, eligibility, disqualification, prizes, and disputes are provided separately in our Tournament Rules / Terms & Conditions.",
      "Nothing in this Privacy Policy is intended to remove or restrict any rights that cannot lawfully be excluded under applicable law."
    ]
  },
  {
    "title": "6. Tournaments and Prizes",
    "blocks": [
      "PLAY INFINITY may conduct promotional or competitive tournaments from time to time.",
      "Unless expressly stated otherwise in the applicable tournament rules:",
      "- Tournament participation does not require payment of an entry fee;\n- PLAY INFINITY does not permit users to wager or stake real money on tournament outcomes;\n- Users are not required to deposit money in order to compete for a tournament prize;\n- Virtual coins, diamonds, or other in-app items are not intended to function as wagers for real-world prizes;\n- Any promotional gifts or prizes are subject to the applicable Tournament Rules;\n- Prize availability, eligibility, number of winners, prize description, and fulfilment conditions may vary by tournament.",
      "PLAY INFINITY may provide physical or other non-cash promotional rewards to eligible winners where permitted by applicable law and platform policies.",
      "Tournament prizes are promotional rewards and should not be interpreted as an investment, guaranteed income, financial return, or opportunity to earn money.",
      "PLAY INFINITY may restrict, cancel, modify, postpone, or terminate a tournament where reasonably necessary because of technical issues, suspected cheating, fraud, security concerns, insufficient participation, legal requirements, third-party failures, or other circumstances beyond our reasonable control."
    ]
  },
  {
    "title": "7. Custom Tournament Feature",
    "blocks": [
      "PLAY INFINITY may provide a \"Create Custom Tournament\" feature that allows eligible users to create or organize tournaments within the Platform.",
      "This feature is provided solely as an in-platform gaming and social functionality.",
      "Creating or joining a custom tournament does not create a financial wagering arrangement between participants or between a participant and PLAY INFINITY.",
      "Users must not use the custom tournament functionality to:",
      "- Collect entry fees;\n- Wager money;\n- Conduct betting;\n- Offer cash prizes through the Platform;\n- Exchange virtual items for money;\n- Conduct unlawful gambling or gaming activities;\n- Facilitate transactions outside the Platform that violate applicable law or Platform rules.",
      "PLAY INFINITY reserves the right to suspend, remove, modify, or restrict custom tournaments that violate applicable law, Platform policies, or our Terms & Conditions."
    ]
  },
  {
    "title": "8. Rewarded Advertisements",
    "blocks": [
      "PLAY INFINITY may provide optional rewarded advertisements through which users may receive eligible in-app rewards after completing an advertisement.",
      "Reward availability, frequency, eligibility, and value may vary.",
      "Advertising content may be provided by third-party advertising partners. PLAY INFINITY does not control every advertisement displayed by those providers.",
      "Users should not interpret advertisements displayed through PLAY INFINITY as an endorsement or guarantee of the advertised product or service."
    ]
  },
  {
    "title": "9. Sharing of Information",
    "blocks": [
      "We may share information with service providers and third parties where reasonably necessary to operate PLAY INFINITY.",
      "These may include:",
      "- Cloud hosting providers;\n- Database and infrastructure providers;\n- Authentication providers;\n- Analytics providers;\n- Advertising providers;\n- App-store and payment providers;\n- Customer-support providers;\n- Security and fraud-prevention providers;\n- Tournament or prize-fulfilment providers, where applicable;\n- Professional advisers;\n- Government authorities or law-enforcement agencies where legally required or reasonably necessary to protect rights, safety, or security.",
      "We aim to limit information shared with service providers to information reasonably necessary for the relevant service.",
      "We do not intend to sell your personal information merely for monetary consideration.",
      "Where third-party services are used, those providers may process information according to their own privacy policies and terms."
    ]
  },
  {
    "title": "10. Publicly Visible Information",
    "blocks": [
      "Certain information may be visible to other PLAY INFINITY users when necessary for Platform functionality.",
      "For example, tournament or leaderboard features may display:",
      "- Username;\n- Player avatar;\n- Score;\n- Rank;\n- Tournament position;\n- Achievement or game statistics.",
      "Users should therefore avoid including personal information such as phone numbers, addresses, passwords, financial information, or other sensitive information in usernames, tournament names, descriptions, or other publicly visible content."
    ]
  },
  {
    "title": "11. Data Security",
    "blocks": [
      "We take reasonable technical and organizational measures designed to protect information against unauthorized access, misuse, alteration, disclosure, loss, or destruction.",
      "Depending on the nature of the information and technical environment, security measures may include:",
      "- Access controls;\n- Authentication mechanisms;\n- Server-side security controls;\n- Encryption or secure transmission where appropriate;\n- Monitoring and logging;\n- Backup and recovery mechanisms;\n- Fraud and abuse detection;\n- Restricting internal access to information.",
      "However, no internet service, application, server, or electronic transmission can be guaranteed to be completely secure.",
      "Accordingly, while we work to protect information, we cannot guarantee absolute security."
    ]
  },
  {
    "title": "12. Data Retention",
    "blocks": [
      "We retain information only for as long as reasonably necessary for the purposes described in this Privacy Policy, including:",
      "- Providing the Platform;\n- Maintaining gameplay and tournament records;\n- Preventing fraud and cheating;\n- Resolving disputes;\n- Complying with legal obligations;\n- Maintaining security;\n- Enforcing agreements; and\n- Protecting our legitimate interests.",
      "Different categories of information may be retained for different periods.",
      "When information is no longer required, we may delete, anonymize, or otherwise securely dispose of it, subject to applicable legal, technical, and operational requirements."
    ]
  },
  {
    "title": "13. Account and Data Deletion",
    "blocks": [
      "Where applicable, users may request deletion of their account and associated personal information through the available account-management functionality or by contacting us using the details provided below.",
      "Some information may need to be retained where required or permitted by law, or where reasonably necessary for security, fraud prevention, dispute resolution, legal compliance, or enforcement of our agreements.",
      "Deletion of an account may result in loss of:",
      "- Gameplay progress;\n- Scores;\n- Rankings;\n- Tournament history;\n- Virtual items;\n- Achievements;\n- Other account-associated information.",
      "Certain information that has already been legitimately incorporated into aggregate or anonymized records may not be capable of being linked back to the deleted account."
    ]
  },
  {
    "title": "14. Your Privacy Rights",
    "blocks": [
      "Depending on applicable law and your circumstances, you may have rights relating to your personal data, which may include:",
      "- Requesting information about personal data processed by us;\n- Requesting correction of inaccurate or incomplete information;\n- Requesting deletion or erasure where legally available;\n- Withdrawing consent where processing is based on consent;\n- Raising a grievance regarding our processing of personal data;\n- Exercising other rights provided under applicable data-protection law.",
      "Requests may be subject to reasonable verification procedures to prevent unauthorized access to another person's information.",
      "You may contact us using the details provided in Section 20 of this Privacy Policy."
    ]
  },
  {
    "title": "15. Children's Privacy",
    "blocks": [
      "PLAY INFINITY is intended to be used in accordance with applicable age requirements and laws.",
      "We do not knowingly seek to collect personal information from children in violation of applicable law.",
      "Where applicable law requires parental or guardian involvement, age verification, consent, or restrictions on certain features, we will take reasonable steps to comply with those requirements.",
      "If you believe that a child has provided personal information to us in circumstances where such collection was not permitted, please contact us so that we can review the situation and take appropriate action."
    ]
  },
  {
    "title": "16. Third-Party Services and Links",
    "blocks": [
      "PLAY INFINITY may use or integrate third-party services for advertising, analytics, authentication, hosting, payments, game functionality, security, or other purposes.",
      "The Platform may also contain links or references to third-party services.",
      "We are not responsible for the privacy practices, content, security, or policies of independent third parties.",
      "Users should review the privacy policies of relevant third-party services before providing information to them."
    ]
  },
  {
    "title": "17. International Processing",
    "blocks": [
      "Depending on the infrastructure and service providers used by PLAY INFINITY, information may be processed or stored on servers located in India or other countries.",
      "Where required by applicable law, we will take appropriate measures concerning such transfers, processing, or storage."
    ]
  },
  {
    "title": "18. Fraud, Cheating and Platform Security",
    "blocks": [
      "To maintain fair gameplay and protect users, PLAY INFINITY may process technical, gameplay, account, and tournament information for purposes of detecting:",
      "- Cheating;\n- Bots or automated gameplay;\n- Score manipulation;\n- Exploitation of software vulnerabilities;\n- Multiple-account abuse;\n- Reward abuse;\n- Tournament manipulation;\n- Unauthorized access;\n- Fraudulent activity;\n- Other violations of Platform rules.",
      "We may investigate suspicious activity and take appropriate measures, including cancelling affected scores, removing rewards, restricting participation, suspending accounts, or taking other actions permitted by our Terms & Conditions and applicable law."
    ]
  },
  {
    "title": "19. Changes to This Privacy Policy",
    "blocks": [
      "We may update this Privacy Policy from time to time to reflect:",
      "- Changes to the Platform;\n- New features;\n- Changes in technology;\n- Changes in our data-processing practices;\n- Changes in applicable laws or regulations;\n- Changes in third-party services.",
      "When we make changes, we may update the \"Last Updated\" date and, where appropriate, provide additional notice through the Platform or other reasonable means.",
      "Users are encouraged to periodically review the latest version of this Privacy Policy.",
      "Where applicable law requires renewed consent or another form of user action for a material change, we will follow the applicable legal requirements rather than relying solely on continued use.",
      "Where legally permitted, continued use of PLAY INFINITY after an updated Privacy Policy becomes effective will constitute acknowledgment of the updated policy.",
      "If you do not agree with an updated Privacy Policy, you should discontinue use of the Platform and, where available, request deletion of your account and personal information."
    ]
  },
  {
    "title": "20. Contact and Grievance",
    "blocks": [
      "If you have questions, concerns, requests, or grievances regarding this Privacy Policy or the processing of your personal information, please contact:",
      "PLAY INFINITY",
      "Privacy / Grievance Contact: \nEmail: (krishnainfinityofficial@gmail.com)",
      "We will review and respond to privacy-related requests in accordance with applicable law."
    ]
  },
  {
    "title": "21. Governing Law",
    "blocks": [
      "This Privacy Policy shall be interpreted in accordance with applicable laws and regulations.\nNothing in this Privacy Policy is intended to exclude, restrict, or waive any rights or remedies that cannot legally be excluded or restricted."
    ]
  },
  {
    "title": "22. Your Acknowledgment",
    "blocks": [
      "By using PLAY INFINITY, you acknowledge that you have had an opportunity to review this Privacy Policy and understand how information may be processed in connection with the Platform.\nIf you do not agree with this Privacy Policy, please discontinue use of PLAY INFINITY.\nLast Updated: [DD Month YYYY]"
    ]
  }
];
const sectionId = (index: number) => `play-infinity-section-${index + 1}`;

function PolicyBlock({ text }: { text: string }) {
  const lines = text.split("\n");
  if (lines.every((line) => line.startsWith("- "))) {
    return <ul className="list-disc pl-6 space-y-2">{lines.map((line, index) => <li key={index}>{line.slice(2)}</li>)}</ul>;
  }
  if (lines.every((line) => /^\d+\. /.test(line))) {
    return <ol className="list-decimal pl-6 space-y-2">{lines.map((line, index) => <li key={index}>{line.replace(/^\d+\. /, "")}</li>)}</ol>;
  }
  if (/^\d+\.\d+ /.test(text) && lines.length === 1) {
    return <h3 className="text-lg font-semibold text-foreground pt-3">{text}</h3>;
  }
  return <p className="whitespace-pre-line break-words">{text}</p>;
}

export default function PrivacyPlayInfinity() {
  return (
    <Layout>
      <section className="py-12 md:py-20 bg-gradient-to-b from-card to-background">
        <div className="container px-4">
          <AnimatedSection instant className="max-w-4xl mx-auto">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <Button variant="outline" size="sm" asChild><Link to="/products"><ArrowLeft className="mr-2 h-4 w-4" />Back to Products</Link></Button>
              <div className="flex flex-wrap gap-2"><Badge variant="secondary">PLAY INFINITY</Badge><Badge variant="outline">Privacy Policy</Badge></div>
            </div>
            <div className="rounded-3xl border border-border/50 bg-background/40 p-6 md:p-10 shadow-2xl shadow-primary/10">
              <Shield className="h-8 w-8 text-primary mb-4" />
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">Privacy Policy - PLAY INFINITY</h1>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-6">
                <div className="rounded-2xl bg-card/60 border border-border/50 p-4"><dt className="text-xs text-muted-foreground">Effective Date</dt><dd className="font-semibold mt-1">[DD Month YYYY]</dd></div>
                <div className="rounded-2xl bg-card/60 border border-border/50 p-4"><dt className="text-xs text-muted-foreground">Last Updated</dt><dd className="font-semibold mt-1">[DD Month YYYY]</dd></div>
              </dl>
              <div className="space-y-3 text-muted-foreground">{introduction.map((text, index) => <PolicyBlock key={index} text={text} />)}</div>
            </div>
          </AnimatedSection>
        </div>
      </section>
      <section className="py-12">
        <div className="container px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <aside className="lg:col-span-4 lg:sticky lg:top-24">
              <Card className="border-border/50 bg-card/60"><CardContent className="p-6">
                <h2 className="font-semibold mb-4">On this page</h2>
                <nav aria-label="PLAY INFINITY policy sections"><ul className="space-y-2">{sections.map((section, index) => <li key={section.title}><a className="text-sm text-muted-foreground hover:text-primary" href={`#${sectionId(index)}`}>{section.title}</a></li>)}</ul></nav>
              </CardContent></Card>
            </aside>
            <div className="lg:col-span-8 space-y-8">
              {sections.map((section, index) => (
                <section key={section.title} id={sectionId(index)} className="scroll-mt-24 rounded-2xl border border-border/50 bg-card/40 p-6 md:p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-4">{section.title}</h2>
                  <div className="space-y-3 text-muted-foreground">{section.blocks.map((text, blockIndex) => <PolicyBlock key={blockIndex} text={text} />)}</div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
