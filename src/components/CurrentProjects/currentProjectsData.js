const { data, error } = await supabase.storage
  .from("projects")
  .list("current-projects", {
    limit: 100,
    sortBy: {
      column: "name",
      order: "asc",
    },
  });

if (error) {
  console.error("Error loading videos:", error);
  return;
}

const videos = (data || [])
  .filter((file) => file.name.toLowerCase().endsWith(".mp4"))
  .map((file) => ({
    id: file.id || file.name,
    videoUrl: supabase.storage
      .from("projects")
      .getPublicUrl(`current-projects/${file.name}`).data.publicUrl,
  }));