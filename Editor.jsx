import { useState, useEffect } from "react";
import { v4 as uuid } from "uuid";
import PageTitle from "./PageTitle";
import BlockList from "./BlockList";

export default function Editor() {
  const [title, setTitle] = useState("");
  const [blocks, setBlocks] = useState(() => {
    const saved = localStorage.getItem("notion-blocks");
    return saved ? JSON.parse(saved) : [{ id: uuid(), type: "text", content: "" }];
  });

  useEffect(() => {
    localStorage.setItem("notion-blocks", JSON.stringify(blocks));
  }, [blocks]);

  const updateBlock = (id, content) => {
    setBlocks((prev) =>
      prev.map((block) =>
        block.id === id ? { ...block, content } : block
      )
    );
  };

  const addBlockAfter = (id) => {
    const index = blocks.findIndex((b) => b.id === id);
    const newBlock = { id: uuid(), type: "text", content: "" };
    const updated = [...blocks];
    updated.splice(index + 1, 0, newBlock);
    setBlocks(updated);
  };

  const deleteBlock = (id) => {
    if (blocks.length === 1) return;
    setBlocks((prev) => prev.filter((b) => b.id !== id));
  };

  const updateBlockType = (id, type) => {
    setBlocks((prev) =>
      prev.map((block) =>
        block.id === id ? { ...block, type } : block
      )
    );
  };

  return (
    <>
      <PageTitle title={title} setTitle={setTitle} />
      <BlockList
        blocks={blocks}
        updateBlock={updateBlock}
        addBlockAfter={addBlockAfter}
        deleteBlock={deleteBlock}
        updateBlockType={updateBlockType}
      />
    </>
  );
}
