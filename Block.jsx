import { useState, useRef } from "react";
import SlashMenu from "./SlashMenu";

export default function Block({
  block,
  updateBlock,
  addBlockAfter,
  deleteBlock,
  updateBlockType
}) {
  const [showMenu, setShowMenu] = useState(false);
  const ref = useRef();

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addBlockAfter(block.id);
    }

    if (e.key === "Backspace" && block.content === "") {
      e.preventDefault();
      deleteBlock(block.id);
    }

    if (e.key === "/") {
      setShowMenu(true);
    }
  };

  const getClass = () => {
    switch (block.type) {
      case "heading":
        return "text-2xl font-semibold";
      case "todo":
        return "text-base";
      default:
        return "text-base";
    }
  };

  return (
    <div className="group relative py-1 hover:bg-notionHover rounded">
      <div
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        onInput={(e) => updateBlock(block.id, e.currentTarget.textContent)}
        onKeyDown={handleKeyDown}
        className={`outline-none text-notionText ${getClass()}`}
        placeholder="Type '/' for commands"
      >
        {block.content}
      </div>

      {showMenu && (
        <SlashMenu
          onSelect={(type) => {
            updateBlockType(block.id, type);
            setShowMenu(false);
          }}
        />
      )}
    </div>
  );
}
