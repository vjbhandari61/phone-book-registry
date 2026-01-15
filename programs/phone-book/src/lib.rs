use anchor_lang::prelude::*;

declare_id!("8CxHHB4C1PoL4vChPEeHcbTtBZnZSk1g1N6vqWVh2vZe");

#[program]
mod registry {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>, name: String, phone: u64) -> Result<()> {
        msg!(
            "Data received ====> owner_addr {:?}, name {}, phone {}",
            ctx.accounts.owner.key(),
            name,
            phone
        );
        let registry = &mut ctx.accounts.registry;
        registry.name = name;
        registry.phone = phone;
        msg!("Data has been successfully recorded");
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize<'info> {
    #[account(mut)]
    pub owner: Signer<'info>,

    #[account(
        init,
        payer = owner,
        space = 8 + (4+ 32) + 8,
        seeds = [b"registry", owner.key().as_ref()],
        bump
    )]
    pub registry: Account<'info, RegistryAccount>,
    pub system_program: Program<'info, System>,
}

#[account]
pub struct RegistryAccount {
    name: String,
    phone: u64,
}
