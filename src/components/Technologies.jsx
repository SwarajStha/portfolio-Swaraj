import Section from "./Section";
import { toolGroups } from "./toolGroups";
import Toolkit from "./Toolkit";

const Technologies = ({ onOpenReference }) => (
  <Section
    id="technologies"
    title="Technologies"
    intro="What I work with. Select a tool to see where I've used it."
  >
    <Toolkit groups={toolGroups} initialTool="Vue 3" onOpenReference={onOpenReference} />
  </Section>
);

export default Technologies;
