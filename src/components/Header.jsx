export default function Header({ profile }) {
  return (
    <header className="max-w-5xl mx-auto px-6 py-10">
      <div className="flex items-center gap-6">
        {profile.avatar ? (
          <img src={profile.avatar} alt="avatar"
               className="w-20 h-20 rounded-full object-cover ring-2 ring-gray-200" />
        ) : null}
        <div>
          <h1 className="text-3xl font-bold">{profile.display_name}</h1>
          <p className="text-gray-600">{profile.tagline}</p>
          <div className="mt-2 flex gap-4 text-sm">
            {profile.email && <a className="underline" href={`mailto:${profile.email}`}>Email</a>}
            {profile.socials?.github && <a className="underline" href={profile.socials.github}>GitHub</a>}
            {profile.socials?.linkedin && <a className="underline" href={profile.socials.linkedin}>LinkedIn</a>}
            {profile.socials?.x && <a className="underline" href={profile.socials.x}>X</a>}
          </div>
        </div>
      </div>
    </header>
  );
}