const previewSrcByPersonalityId: Record<string, string> = {
  cinematic: "/generated.html",
  surgical: "/generated-surgical.html",
  minimal: "/generated-minimal.html",
  brutalist: "/generated-brutalist.html",
  apple: "/generated-apple.html",
  experimental: "/generated-experimental.html",
};

export function getPreviewSrc(personalityId: string) {
  return previewSrcByPersonalityId[personalityId] ?? previewSrcByPersonalityId.cinematic;
}
