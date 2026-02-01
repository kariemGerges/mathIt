/**
 * Curriculum UI components.
 *
 * Hierarchy: CurriculumView → DomainBlock → SkillAreaBlock → SubskillBlock → ObjectiveItem.
 * Each level corresponds to the curriculum data: Domain → Skill Area → Subskill → Learning Objective.
 */

export { CurriculumView } from "./CurriculumView";
export { DomainBlock } from "./DomainBlock";
export { SkillAreaBlock } from "./SkillAreaBlock";
export { SubskillBlock } from "./SubskillBlock";
export { ObjectiveItem } from "./ObjectiveItem";

export type { CurriculumViewProps } from "./CurriculumView";
export type { DomainBlockProps } from "./DomainBlock";
export type { SkillAreaBlockProps } from "./SkillAreaBlock";
export type { SubskillBlockProps } from "./SubskillBlock";
export type { ObjectiveItemProps } from "./ObjectiveItem";
