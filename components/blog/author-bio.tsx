interface AuthorBioProps {
  name: string;
  date: string;
  readingTime: string;
}

/**
 * Generates a deterministic background color for the avatar
 * based on the first letter of the author's name.
 */
function getAvatarColor(name: string): string {
  const colors = [
    "bg-orange-500",
    "bg-blue-500",
    "bg-green-500",
    "bg-purple-500",
    "bg-pink-500",
    "bg-amber-500",
    "bg-teal-500",
    "bg-indigo-500",
  ];
  const index = (name.charCodeAt(0) ?? 0) % colors.length;
  return colors[index];
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function AuthorBio({ name, date, readingTime }: AuthorBioProps) {
  const initial = name.charAt(0).toUpperCase();
  const avatarColor = getAvatarColor(name);
  const formattedDate = formatDate(date);

  return (
    <div className="flex items-center gap-3">
      {/* Avatar circle with author initial */}
      <div
        className={[
          "flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold text-white shadow-sm",
          avatarColor,
        ].join(" ")}
        aria-label={`${name}'s avatar`}
      >
        {initial}
      </div>

      {/* Meta text */}
      <div className="flex flex-col leading-tight">
        <span className="text-sm font-semibold text-slate-800">{name}</span>
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <time dateTime={date}>{formattedDate}</time>
          <span aria-hidden="true">·</span>
          <span>{readingTime}</span>
        </div>
      </div>
    </div>
  );
}
