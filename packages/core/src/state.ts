import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const STATE_DIR = ".shipshot";
const STATE_FILE = "state.json";

interface ShipshotState {
  lastRunCommit: string;
}


export async function readState(repoRoot:string): Promise<ShipshotState | null> {
    const stateFilePath = path.join(repoRoot, STATE_DIR, STATE_FILE);
    try {
        const stateFileContent = await readFile(stateFilePath, "utf-8");

        if (!stateFileContent.trim()) {
             return null;
            }

        return JSON.parse(stateFileContent) as ShipshotState;
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code === "ENOENT") {
            return null; // State file does not exist
        }
        throw error; // Rethrow other errors
    }
}


export async function saveState(repoRoot:string, commitHash: string): Promise<void> {
    const stateDirPath = path.join(repoRoot, STATE_DIR);
    const stateFilePath = path.join(stateDirPath, STATE_FILE);
    await mkdir(stateDirPath, { recursive: true });
    const state: ShipshotState = { lastRunCommit: commitHash };
    await writeFile(stateFilePath, JSON.stringify(state, null, 2), "utf-8");
}
