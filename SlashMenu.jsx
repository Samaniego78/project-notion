export default function SlashMenu({ onSelect }) {
  return (
    <div className="absolute z-10 mt-2 w-48 bg-white border rounded shadow">
      <div
        className="px-3 py-2 hover:bg-notionHover cursor-pointer"
        onClick={() => onSelect("text")}
      >
        Text
      </div>
      <div
        className="px-3 py-2 hover:bg-notionHover cursor-pointer"
        onClick={() => onSelect("heading")}
      >
        Heading
      </div>
      <div
        className="px-3 py-2 hover:bg-notionHover cursor-pointer"
        onClick={() => onSelect("todo")}
      >
        Todo
      </div>
    </div>
  );
}
