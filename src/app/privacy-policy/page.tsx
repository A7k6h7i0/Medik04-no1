import { PageHeader } from "@/components/ui/PageHeader";

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader title="Privacy Policy" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      <section className="py-16">
        <div className="container mx-auto max-w-3xl px-4 prose prose-lg text-muted">
          <p>Medik respects your privacy. This policy describes how we collect, use, and protect your personal information when you use our medical eCommerce website.</p>
          <h2 className="mt-8 font-heading text-xl font-bold text-heading">Information We Collect</h2>
          <p>We collect information you provide when placing orders, creating an account, or contacting us, including name, email, shipping address, and payment details.</p>
          <h2 className="mt-8 font-heading text-xl font-bold text-heading">How We Use Information</h2>
          <p>Your data is used to process orders, improve our services, and communicate about products and promotions relevant to healthcare supplies.</p>
          <h2 className="mt-8 font-heading text-xl font-bold text-heading">Data Security</h2>
          <p>We implement industry-standard security measures to protect your personal and payment information.</p>
        </div>
      </section>
    </>
  );
}
