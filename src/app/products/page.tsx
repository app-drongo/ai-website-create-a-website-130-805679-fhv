import Pageheader from '@/components/Pageheader';
import Cta1 from '@/components/Cta1';

export default function ProductCatalogPage() {
  return (
    <main className="min-h-screen">
      <section id="section-0" className="scroll-mt-16">
        <Pageheader />
      </section>
      <section id="section-1" className="scroll-mt-16">
        <Cta1 />
      </section>
    </main>
  );
}