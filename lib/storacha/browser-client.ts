import * as Client from '@storacha/client'
import { parse as parseProof } from '@storacha/client/proof'
import { StoreMemory } from '@storacha/client/stores/memory'

export async function createBrowserStorachaClient(delegationArchiveBase64?: string) {
  const client = await Client.create({
    store: new StoreMemory()
  })

  if (!delegationArchiveBase64) {
    return client
  }

  const proof = await parseProof(delegationArchiveBase64)
  const space = await client.addSpace(proof)
  await client.setCurrentSpace(space.did())

  return client
}
