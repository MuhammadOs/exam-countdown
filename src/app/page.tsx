import { ExamsApp } from "@/components/exams/ExamsApp";
import { Header } from "@/components/Header";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-6 px-4 pb-16 pt-8 sm:pt-12">
      <Header />
      <ExamsApp />
    </main>
  );
}
