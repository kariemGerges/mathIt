import type { Metadata } from "next";
import { GAMES } from "@/lib/constants";
import { SITE_NAME } from "@/lib/seo";

type Props = { params: Promise<{ gameId: string }>; children: React.ReactNode };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { gameId } = await params;
  const game = GAMES.find((g) => g.id === gameId);
  const title = game ? `${game.name} | ${SITE_NAME}` : `Game | ${SITE_NAME}`;
  const description =
    game?.description ??
    "Play math games aligned with Indiana Math Standards. Kindergarten through 5th grade.";

  return {
    title,
    description,
    robots: { index: true, follow: true },
    openGraph: { title, description },
  };
}

export default function GameLayout({ children }: { children: React.ReactNode }) {
  return children;
}
