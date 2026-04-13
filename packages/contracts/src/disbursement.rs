use soroban_sdk::{contract, contractimpl, Env, Address};

#[contract]
pub struct DisbursementContract;

#[contractimpl]
impl DisbursementContract {
    // TODO: implement send_aid
    pub fn send_aid(env: Env, from: Address, to: Address, amount: i128) {
        // logic here
    }
}
