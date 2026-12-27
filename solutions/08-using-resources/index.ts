export function runWithTrackedResources(log: string[]): string {
  using stack = new DisposableStack()
  log.push('open:A')
  stack.defer(() => {
    log.push('close:A')
  })
  log.push('open:B')
  stack.defer(() => {
    log.push('close:B')
  })
  log.push('work')
  return 'ok'
}

export function runWithAdoptedAbort(log: string[]): boolean {
  let aborted = false
  {
    using stack = new DisposableStack()
    const controller = stack.adopt(new AbortController(), (ctrl) => {
      ctrl.abort('cleanup')
    })
    controller.signal.addEventListener('abort', () => {
      aborted = true
      log.push('aborted')
    })
  }
  return aborted
}
