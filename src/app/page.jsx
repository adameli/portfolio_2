import SplitText from "@/react-bits/SplitText";



const handleAnimationComplete = () => {
  console.log('All letters have animated!');
};


export default function Home() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-4 py-16">
        <header className="mb-16">
          <SplitText
            text="Adam Eliasson"
            className="text-2xl font-semibold text-center"
            delay={100}
            duration={0.6}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="center"
            onLetterAnimationComplete={handleAnimationComplete}
          />

          {/* <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Adam Eliasson</h1> */}
          <p className="mt-4 text-lg text-muted-foreground">
            Webbutvecklare – Next.js, TypeScript, Tailwind
          </p>
        </header>

        <section className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border p-6">
            <h2 className="text-xl font-semibold">Utvalda projekt</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Lägg in 2–4 case med kort text, tech-stack och länk.
            </p>
          </article>
          <article className="rounded-2xl border p-6">
            <h2 className="text-xl font-semibold">Om mig</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Kort pitch + kontakt/CTA.
            </p>
          </article>
        </section>
      </div>
    </main>
  );
}