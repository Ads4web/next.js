const action = async (...args: any[]) => {
  'use server'
  console.log('malformed-arguments action called', args.length)
}

export default function Page() {
  // React implementation detail: `registerServerReference(func, id)` sets `func.$$id = id`.
  const actionId = (action as typeof action & { $$id: string }).$$id
  return <div id="action-id">{actionId}</div>
}
