import * as Client from '@storacha/client'
import { parse as parseProof } from '@storacha/client/proof'
import * as Signer from '@storacha/client/principal/ed25519'
import { StoreMemory } from '@storacha/client/stores/memory'
import { getServerEnv } from '../env'

export async function createStorachaServerClient() {
  const env = getServerEnv()
  const principal = Signer.parse(env.storachaKey)
  const client = await Client.create({
    principal,
    store: new StoreMemory()
  })

  const proof = await parseProof(env.storachaProof)
  const space = await client.addSpace(proof)
  await client.setCurrentSpace(space.did())

  return client
}
