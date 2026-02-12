import Block from "./Block";

export default function BlockList(props) {
  return (
    <div>
      {props.blocks.map((block) => (
        <Block key={block.id} block={block} {...props} />
      ))}
    </div>
  );
}
