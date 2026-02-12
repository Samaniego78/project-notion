export default function PageTitle({ title, setTitle }) {
  return (
    <input
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      placeholder="Untitled"
      className="w-full text-4xl font-bold text-notionText outline-none mb-6"
    />
  );
}
