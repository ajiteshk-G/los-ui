import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { LoanApplicationForm } from '@/components/loan-application-form';
import { LoanProducts } from '@/components/loan-products';
import { RequiredDocuments } from '@/components/required-documents';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow container mx-auto px-4">
        <section className="text-center py-12 md:py-16">
          <h1 className="font-headline text-4xl font-bold tracking-tight lg:text-5xl">Your Financial Goals, Within Reach</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto font-body">
            Apply for a loan in minutes with our secure, simple, and transparent process designed for you.
          </p>
        </section>
        
        <section id="application-form" className="mb-16 scroll-mt-20">
            <LoanApplicationForm />
        </section>

        <section id="loan-products" className="mb-16">
            <LoanProducts />
        </section>

        <section id="required-documents" className="mb-16">
            <RequiredDocuments />
        </section>

      </main>
      <Footer />
    </div>
  );
}
