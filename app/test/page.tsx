import BlurText from "@/components/BlurText";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-5">

      <BlurText
        text="Discover Your Own Style"
        animateBy="letters"
        direction="top"
        delay={50}
        className="text-5xl font-bold"
      />

    </main>
  );
}