import { API } from 'typescript/sync'
import { createFileSystemWithLib } from 'typescript/fs'

export function transpileSnippet(source: string): string {
  using api = new API()
  const result = api.transpileModule(source)
  return result.outputText.trim()
}

export function checkVirtualFile(fileName: string, source: string): number[] {
  using api = new API()
  using snapshot = api.createSnapshot({
    fileSystem: createFileSystemWithLib([[fileName, source]]),
    createPrograms: [
      {
        rootFiles: [fileName],
        compilerOptions: { strict: true, noEmit: true },
      },
    ],
  })
  const [program] = snapshot.operation.createdPrograms
  return program.getSemanticDiagnostics().map((diag) => diag.code)
}
