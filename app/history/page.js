import HistoryContent from "../components/history/HistoryContent";
import HistoryStats from "../components/history/HistoryStats";
import WelcomeSection from "../components/history/WelcomeSection";
import { createClient } from "../lib/server";
import { getHistory } from "./actions";

export default async function History() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return null;

  const { history, stats } = await getHistory(supabase, user.id);

  return (
    <main>
      <HistoryContent initialHistory={history} stats={stats} />
    </main>
  );
}