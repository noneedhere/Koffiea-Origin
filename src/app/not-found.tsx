import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { BrandMark } from "@/components/layout/BrandMark";
import { localizePath } from "@/lib/i18n/config";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-dvh items-center py-16">
      <Container size="narrow" className="text-center">
        <div className="mb-8 flex justify-center">
          <BrandMark />
        </div>
        <p className="text-xs font-semibold tracking-[0.16em] uppercase text-terracotta">
          404 — Not Found
        </p>
        <h1 className="mt-3 font-display text-3xl font-medium text-espresso sm:text-4xl">
          Halaman tidak ditemukan / Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-ink-muted sm:text-base">
          Tautan yang Anda akses mungkin sudah berpindah atau belum tersedia
          pada tahap pengembangan saat ini.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href={localizePath("id", "/")} variant="primary">
            Beranda (ID)
          </ButtonLink>
          <ButtonLink href={localizePath("en", "/")} variant="secondary">
            Home (EN)
          </ButtonLink>
        </div>
      </Container>
    </main>
  );
}
