import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-electric-400 to-electric-500">
          {profile.name}
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-4">{profile.title}</p>
        <p className="text-lg text-gray-400 mb-8">{profile.location}</p>
        <p className="text-base md:text-lg text-gray-300 leading-relaxed max-w-xl mx-auto mb-4">
          {profile.tagline}
        </p>
        <p className="text-base md:text-lg text-gray-300 leading-relaxed max-w-xl mx-auto mb-12">
          {profile.bio}
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href={`mailto:${profile.email}`}
            className="px-6 py-3 bg-electric-400/20 border border-electric-400 rounded-lg hover:bg-electric-400/30 transition-colors"
          >
            Email
          </a>
          <a
            href={profile.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-glow-500/20 border border-glow-500 rounded-lg hover:bg-glow-500/30 transition-colors"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-electric-500/20 border border-electric-500 rounded-lg hover:bg-electric-500/30 transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </main>
  );
}
