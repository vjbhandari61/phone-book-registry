import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { Registry } from "../target/types/registry";
import { expect } from "chai";

describe("phone-book", async () => {
  // Configure the client to use the local cluster.
  anchor.setProvider(anchor.AnchorProvider.env());
  const provider = anchor.getProvider() as anchor.AnchorProvider;

  const data = {
    name: "Vijay",
    phone: new anchor.BN(2299338922)
  }

  const program = anchor.workspace.registry as Program<Registry>;

  const owner = provider.wallet.payer;

  const [registryPDA] =
  anchor.web3.PublicKey.findProgramAddressSync(
    [Buffer.from("registry"), owner.publicKey.toBuffer()],
    program.programId
  );

  it("Stores Name and Phone Number safely ", async () => {
    // Add your test here.
    const tx = await program.methods.initialize(data.name, data.phone).accounts({
      owner: owner.publicKey,
    }).signers([owner]).rpc();
    console.log("Your transaction signature", tx);

    const registry = await program.account.registryAccount.fetch(registryPDA);
    expect(registry.name).to.eq(data.name);
    expect(registry.phone.toNumber()).to.eq(data.phone.toNumber());
  });
});


