/**
 * The application shell. For now it is a holding page: the features land behind it as the roadmap's MVP
 * describes.
 */
export function App() {
  return (
    <main className="grid min-h-dvh place-items-center p-6">
      <div className="stack max-w-prose text-center">
        <h1 className="text-title-lg">Lore</h1>
        <p>Roleplay with language models, on your own keys, at your own risk.</p>
        <p className="text-text-secondary">
          Nothing works yet. The characters are still being written, and most of them have already given up.
        </p>
      </div>
    </main>
  );
}
