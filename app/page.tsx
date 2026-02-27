export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-5xl font-bold mb-8">Simple Test</h1>
        <p className="text-xl mb-4">
          This is a simple Next.js page that works.
        </p>
        <div className="bg-slate-800 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">What You Get</h2>
          <ul className="space-y-2">
            <li className="flex items-center gap-3">
              <span className="text-green-400 font-bold">✓</span>
              <span>A clean, working page</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-green-400 font-bold">✓</span>
              <span>Proper Tailwind CSS</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-green-400 font-bold">✓</span>
              <span>Mobile responsive</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-green-400 font-bold">✓</span>
              <span>Fast loading</span>
            </li>
          </ul>
        </div>
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg p-8 text-white">
          <p className="text-lg font-semibold mb-2">Built with Skills</p>
          <ul className="space-y-1">
            <li className="flex items-center gap-2">
              <span>🎨</span>
              <span>Frontend Design Ultimate</span>
            </li>
            <li className="flex items-center gap-2">
              <span>🔍</span>
              <span>Find Skills</span>
            </li>
            <li className="flex items-center gap-2">
              <span>🌐</span>
              <span>Agent Browser</span>
            </li>
            <li className="flex items-center gap-2">
              <span>🛠️</span>
              <span>Skill Creator</span>
            </li>
            <li className="flex items-center gap-2">
              <span>⚛️</span>
              <span>Vercel React Native</span>
            </li>
            <li className="flex items-center gap-2">
              <span>🔍</span>
              <span>Audit Website</span>
            </li>
            <li className="flex items-center gap-2">
              <span>📊</span>
              <span>SEO Audit</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
