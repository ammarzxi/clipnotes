const { videos, notes, summaries } = await searchContent(
  supabase,
  user.id,
  query,
);
