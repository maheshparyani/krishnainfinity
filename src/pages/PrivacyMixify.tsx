import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { NonCopyableContent } from "@/components/NonCopyableContent";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Mail, Shield, Music } from "lucide-react";

const SUPPORT_EMAIL = "krishnainfinityofficial@gmail.com";

const quickNav = [
  { id: "information-we-collect", label: "Information We Collect" },
  { id: "how-we-use-information", label: "How We Use Information" },
  { id: "audio-processing", label: "Audio Processing" },
  { id: "temporary-files", label: "Temporary Files & Cache" },
  { id: "user-generated-content", label: "User Generated Content" },
  { id: "copyright", label: "Copyright & IP" },
  { id: "copyright-complaints", label: "Copyright Complaints" },
  { id: "user-responsibilities", label: "User Responsibilities" },
  { id: "rewards-diamonds", label: "Rewards & Diamonds" },
  { id: "subscriptions", label: "Subscriptions & Purchases" },
  { id: "data-security", label: "Data Security" },
  { id: "third-party-services", label: "Third-Party Services" },
  { id: "children-privacy", label: "Children's Privacy" },
  { id: "account-moderation", label: "Account & Moderation" },
  { id: "changes-to-policy", label: "Changes to This Policy" },
  { id: "data-deletion", label: "Data Deletion Requests" },
  { id: "link-based-audio-import", label: "Link-Based Audio Import" },
  { id: "contact-us", label: "Contact Us" },
];

function PolicySection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-2xl font-bold text-foreground">{title}</h2>
      <div className="mt-3 space-y-3 text-muted-foreground">{children}</div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 list-disc pl-6">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

const PrivacyMixify = () => {
  return (
    <Layout>
      <section className="py-12 md:py-20 bg-gradient-to-b from-card to-background relative overflow-hidden">
        <div className="container px-4 relative z-10">
          <AnimatedSection instant animation="fade-up" className="max-w-4xl mx-auto">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <Button variant="outline" size="sm" asChild>
                  <Link to="/products" className="inline-flex items-center">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Products
                  </Link>
                </Button>

                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="secondary" className="px-3 py-1">
                    Mixify Music
                  </Badge>
                  <Badge variant="outline" className="px-3 py-1">
                    Privacy Policy
                  </Badge>
                </div>
              </div>

              <div className="rounded-3xl border border-border/50 bg-background/40 backdrop-blur-xl p-8 md:p-10 shadow-2xl shadow-primary/10">
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Music className="h-6 w-6 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                      Privacy Policy – Mixify Music
                    </h1>
                    <p className="text-muted-foreground mt-2">
                      Welcome to Mixify Music (&quot;Mixify Music&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;).
                      This Privacy Policy explains how we collect, use, store, and protect
                      information when you use Mixify Music and its related services.
                    </p>
                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="rounded-2xl bg-card/60 border border-border/50 p-4">
                        <div className="text-xs text-muted-foreground">App</div>
                        <div className="font-semibold text-foreground mt-1">Mixify Music</div>
                      </div>
                      <div className="rounded-2xl bg-card/60 border border-border/50 p-4">
                        <div className="text-xs text-muted-foreground">Platform</div>
                        <div className="font-semibold text-foreground mt-1">Android / iOS</div>
                      </div>
                      <div className="rounded-2xl bg-card/60 border border-border/50 p-4">
                        <div className="text-xs text-muted-foreground">Last updated</div>
                        <div className="font-semibold text-foreground mt-1">30-08-2026</div>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-6">
                      By accessing or using Mixify Music, you agree to the practices described in
                      this Privacy Policy. If you do not agree, please do not use Mixify Music.
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Looking for Ludo Reverse?{" "}
                      <Link to="/privacy" className="text-primary underline font-medium">
                        Ludo Reverse Privacy Policy
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-12 relative overflow-hidden">
        <div className="container px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="order-2 lg:order-1 lg:col-span-4 lg:sticky lg:top-24">
              <AnimatedSection instant animation="fade-right">
                <Card className="border-border/50 bg-card/60 backdrop-blur-xl">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between gap-4">
                      <h2 className="text-lg font-semibold text-foreground">Quick Navigation</h2>
                      <a
                        href="#contact-us"
                        className="text-sm text-primary hover:text-primary/80 transition-colors inline-flex items-center"
                      >
                        <Mail className="mr-2 h-4 w-4" />
                        Contact
                      </a>
                    </div>
                    <Separator className="my-4" />
                    <nav className="space-y-1 max-h-[60vh] overflow-y-auto pr-1">
                      {quickNav.map((item) => (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          className="block rounded-xl px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-colors"
                        >
                          {item.label}
                        </a>
                      ))}
                    </nav>
                    <Separator className="my-4" />
                    <div className="text-xs text-muted-foreground">App Name: Mixify Music</div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-8 min-w-0">
              <AnimatedSection instant animation="fade-up">
                <Card className="border-border/50 bg-background/40 backdrop-blur-xl">
                  <NonCopyableContent>
                  <CardContent className="p-6 md:p-10 space-y-10">
                    <PolicySection id="information-we-collect" title="1. Information We Collect">
                      <p>
                        Mixify Music is an audio creation, editing, and utility platform. Depending
                        on how you use the app, we may collect the following:
                      </p>
                      <div>
                        <div className="font-semibold text-foreground">A. Information You Provide</div>
                        <BulletList
                          items={[
                            "Username or profile name",
                            "Profile image",
                            "Email address",
                            "Support requests and feedback",
                            "Referral codes",
                            "Audio files uploaded by you",
                            "Audio recordings created by you",
                            "Content descriptions, titles, and metadata",
                          ]}
                        />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">B. Device Information</div>
                        <BulletList
                          items={[
                            "Device model",
                            "Operating system version",
                            "App version",
                            "Language settings",
                            "Diagnostic information",
                            "Crash reports",
                            "Performance information",
                          ]}
                        />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">C. Usage Information</div>
                        <BulletList
                          items={[
                            "Features used",
                            "Audio processing activity",
                            "Playback activity",
                            "Subscription status",
                            "Reward activity",
                            "Referral activity",
                            "Mini-game participation",
                            "App interactions",
                            "Session duration",
                          ]}
                        />
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">D. Advertising Information</div>
                        <p>
                          If advertisements are displayed within Mixify Music, advertising partners may
                          collect information necessary to deliver, measure, and improve
                          advertisements, including advertising identifiers, device identifiers,
                          and advertisement interactions. Such collection is governed by the
                          privacy policies of the respective advertising providers.
                        </p>
                      </div>
                    </PolicySection>

                    <PolicySection id="how-we-use-information" title="2. How We Use Information">
                      <p>We use information to:</p>
                      <BulletList
                        items={[
                          "Provide and improve Mixify Music services",
                          "Process audio editing and utility features",
                          "Maintain user accounts",
                          "Deliver subscriptions and premium features",
                          "Operate virtual reward systems",
                          "Improve app performance and reliability",
                          "Respond to support requests",
                          "Detect abuse, fraud, or policy violations",
                          "Comply with legal obligations",
                        ]}
                      />
                    </PolicySection>

                    <PolicySection id="audio-processing" title="3. Audio Processing">
                      <p>Mixify Music provides tools that allow users to:</p>
                      <BulletList
                        items={[
                          "Import audio files",
                          "Import videos and extract audio",
                          "Record audio",
                          "Combine audio tracks",
                          "Create audio mixes",
                          "Generate personalized audio outputs",
                          "Create ringtone-compatible audio",
                          "Organize audio collections",
                        ]}
                      />
                      <p>Depending on the feature being used, processing may occur:</p>
                      <BulletList
                        items={[
                          "On-device",
                          "Through secure cloud infrastructure",
                          "Through authorized service providers",
                        ]}
                      />
                    </PolicySection>

                    <PolicySection id="temporary-files" title="4. Temporary Files and Cache">
                      <p>Certain features may temporarily create:</p>
                      <BulletList
                        items={[
                          "Audio cache files",
                          "Processing files",
                          "Preview files",
                          "Temporary media files",
                        ]}
                      />
                      <p>
                        These files may be automatically deleted after processing is completed.
                        Temporary processing files are intended solely to facilitate
                        functionality and are not necessarily retained permanently.
                      </p>
                    </PolicySection>

                    <PolicySection id="user-generated-content" title="5. User Generated Content">
                      <p>
                        Users may create, upload, record, organize, edit, process, publish, or
                        share content through Mixify Music. Users retain ownership of content they
                        create and upload, subject to any rights necessary for Mixify Music to operate
                        the service.
                      </p>
                      <p>
                        Users are responsible for ensuring that any content they upload,
                        process, publish, or share complies with applicable laws and respects
                        the rights of third parties.
                      </p>
                    </PolicySection>

                    <PolicySection id="copyright" title="6. Copyright and Intellectual Property">
                      <p>
                        Mixify Music respects intellectual property rights and expects users to do the
                        same. Users should only upload, record, process, publish, or share
                        content that they own or are authorized to use.
                      </p>
                      <p>
                        Mixify Music does not actively review every piece of user-generated content
                        prior to publication or processing. Users are responsible for ensuring
                        they possess any required rights, permissions, licenses, or
                        authorizations associated with their content.
                      </p>
                    </PolicySection>

                    <PolicySection id="copyright-complaints" title="7. Copyright Complaints and Content Removal">
                      <p>
                        If you believe content available through Mixify Music infringes your
                        copyright, trademark, or other intellectual property rights, please
                        contact us with:
                      </p>
                      <BulletList
                        items={[
                          "Your full name",
                          "Contact information",
                          "Description of the copyrighted work",
                          "Description of the allegedly infringing content",
                          "Evidence supporting your claim",
                        ]}
                      />
                      <p>Upon receipt of a valid query, we may:</p>
                      <BulletList
                        items={[
                          "Review the content",
                          "Restrict access to content",
                          "Remove content",
                          "Suspend related accounts",
                          "Take additional actions where appropriate",
                        ]}
                      />
                      <p>
                        Contact email:{" "}
                        <a
                          href={`mailto:${SUPPORT_EMAIL}`}
                          className="text-primary underline font-medium"
                        >
                          {SUPPORT_EMAIL}
                        </a>
                      </p>
                    </PolicySection>

                    <PolicySection id="user-responsibilities" title="8. User Responsibilities">
                      <p>By using Mixify Music, you acknowledge that:</p>
                      <BulletList
                        items={[
                          "Content uploads are initiated by users",
                          "Audio recordings are initiated by users",
                          "Editing and processing actions are initiated by users",
                          "Publication and sharing decisions are initiated by users",
                        ]}
                      />
                      <p>
                        Users remain responsible for their use of the platform and for
                        ensuring compliance with applicable laws and rights of third parties.
                      </p>
                    </PolicySection>

                    <PolicySection id="rewards-diamonds" title="9. Mini-Games, Virtual Rewards, and Diamonds">
                      <p>Mixify Music may offer optional engagement features including:</p>
                      <BulletList
                        items={[
                          "Virtual diamonds",
                          "Reward systems",
                          "Referral programs",
                          "Prediction-based mini-games",
                          "Daily engagement activities",
                          "Promotional campaigns",
                        ]}
                      />
                      <p>Virtual items:</p>
                      <BulletList
                        items={[
                          "Have no monetary value",
                          "Are not legal tender",
                          "Cannot be redeemed for cash",
                          "Are provided solely for in-app functionality unless otherwise specified",
                        ]}
                      />
                      <p>Availability of features may vary by region.</p>
                    </PolicySection>

                    <PolicySection id="subscriptions" title="10. Subscriptions and Purchases">
                      <p>Mixify Music may offer:</p>
                      <BulletList
                        items={[
                          "Premium subscriptions",
                          "Virtual items",
                          "Additional platform features",
                        ]}
                      />
                      <p>
                        Payments are processed through authorized platform providers such as
                        Google Play or Apple App Store. Mixify Music does not directly store complete
                        payment card information.
                      </p>
                    </PolicySection>

                    <PolicySection id="data-security" title="11. Data Security">
                      <p>
                        We implement reasonable and industry-standard technical,
                        administrative, and organizational measures designed to protect user
                        information. We continuously work to improve the security, integrity,
                        and reliability of our services.
                      </p>
                      <p>
                        While no method of electronic transmission or storage can guarantee
                        absolute security, we take appropriate steps to safeguard information
                        entrusted to us.
                      </p>
                    </PolicySection>

                    <PolicySection id="third-party-services" title="12. Third-Party Services">
                      <p>Mixify Music may use trusted third-party providers for services such as:</p>
                      <BulletList
                        items={[
                          "Analytics",
                          "Cloud hosting",
                          "Advertising",
                          "Crash reporting",
                          "Subscription management",
                          "Authentication",
                          "Customer support",
                        ]}
                      />
                      <p>
                        Examples of service providers may include Google AdMob, Google Firebase,
                        Google Analytics, Google Cloud Platform, Apple App Store services, Google
                        Play services, RevenueCat, Supabase, or other infrastructure providers as
                        required for operation of the platform.
                      </p>
                      <p>
                        These providers may process information in accordance with their own
                        privacy policies and applicable laws.
                      </p>
                    </PolicySection>

                    <PolicySection id="children-privacy" title="13. Children's Privacy">
                      <p>
                        Mixify Music is intended for users aged 13 years and older. We do not
                        knowingly collect personal information from children below the
                        applicable minimum age required by law.
                      </p>
                      <p>
                        If we become aware that such information has been collected, we may take
                        reasonable steps to remove it.
                      </p>
                    </PolicySection>

                    <PolicySection id="account-moderation" title="14. Account Suspension and Content Moderation">
                      <p>
                        To maintain a safe and compliant platform, Mixify Music reserves the right to
                        remove content, restrict access, suspend accounts, disable features, or
                        investigate suspected violations where reasonably necessary to:
                      </p>
                      <BulletList
                        items={[
                          "Enforce platform policies",
                          "Protect users",
                          "Comply with legal obligations",
                          "Respond to intellectual property complaints",
                          "Maintain service integrity",
                        ]}
                      />
                    </PolicySection>

                    <PolicySection id="changes-to-policy" title="15. Changes to This Privacy Policy">
                      <p>
                        We may update this Privacy Policy from time to time. Updated versions
                        will be published within the application or related services. Continued
                        use of Mixify Music after updates become effective constitutes acceptance of
                        the revised Privacy Policy.
                      </p>
                    </PolicySection>

                    <PolicySection id="data-deletion" title="16. Data Deletion Requests">
                      <p>
                        Users may request deletion of their account and associated personal
                        information by contacting us at{" "}
                        <a
                          href={`mailto:${SUPPORT_EMAIL}`}
                          className="text-primary underline font-medium"
                        >
                          {SUPPORT_EMAIL}
                        </a>
                        . Certain information may be retained where required by law, fraud
                        prevention, security, or legitimate business purposes.
                      </p>
                    </PolicySection>

                    <PolicySection id="link-based-audio-import" title="17. Link-Based Audio Import">
                      <p>
                        MIXIFY allows users to submit supported links to import eligible content
                        for use in the remix workflow.
                      </p>
                      <div>
                        <div className="font-semibold text-foreground">User Responsibility</div>
                        <p>
                          You are responsible for ensuring that you have the necessary rights,
                          permission, or licence to access and use any content submitted through
                          MIXIFY. You must not use the feature to infringe copyright, privacy, or
                          other rights, or for unlawful purposes. MIXIFY does not grant rights to
                          third-party content.
                        </p>
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">Link Processing</div>
                        <p>
                          Submitted links may be processed by MIXIFY and its service providers as
                          necessary to provide this feature. Processing may occur in countries
                          other than your own, where different privacy laws may apply.
                        </p>
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">Technical Information</div>
                        <p>
                          We may process your IP address and limited technical information
                          necessary to operate, secure, and prevent misuse of the link-import
                          service. An approximate location may be inferred from your IP address;
                          precise GPS location is not required for this feature.
                        </p>
                      </div>
                      <p>
                        MIXIFY may reject or stop processing unsupported, unavailable, abusive, or
                        potentially unlawful links. We do not guarantee that every submitted link
                        will be successfully processed.
                      </p>
                    </PolicySection>

                    <PolicySection id="contact-us" title="18. Contact Us">
                      <p>
                        If you have questions regarding this Privacy Policy, copyright concerns,
                        support requests, or privacy-related inquiries, please contact:
                      </p>
                      <div className="mt-5 rounded-2xl border border-border/50 bg-card/60 p-6">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                          <div>
                            <div className="text-sm text-muted-foreground">Support Email</div>
                            <div className="text-lg font-semibold text-foreground">
                              {SUPPORT_EMAIL}
                            </div>
                            <div className="text-sm text-muted-foreground mt-1">App Name: Mixify Music</div>
                          </div>
                          <Button asChild>
                            <a
                              href={`mailto:${SUPPORT_EMAIL}`}
                              className="inline-flex items-center"
                            >
                              <Mail className="mr-2 h-4 w-4" />
                              Email Support
                            </a>
                          </Button>
                        </div>
                      </div>
                      <p className="text-foreground font-medium">Thank you for using Mixify Music.</p>
                    </PolicySection>
                  </CardContent>
                  </NonCopyableContent>
                </Card>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default PrivacyMixify;
