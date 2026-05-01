/**
 * Task 3.1 Conversion Workflow: Planejador Agent → Pi Skill + Extension
 *
 * This script converts the FASE Planejador agent from fase-planejador.md
 * into a pi skill (Markdown) + extension (TypeScript).
 *
 * Steps:
 * 1. Load agent markdown
 * 2. Parse with SkillConverter
 * 3. Build extension config
 * 4. Generate extension TypeScript
 * 5. Write all files
 * 6. Create documentation
 */
/**
 * Conversion workflow for Planejador
 */
declare function convertPlanejadorAgent(): Promise<{
    status: string;
    agent: string;
    outputDir: string;
    files: string[];
}>;
export { convertPlanejadorAgent };
