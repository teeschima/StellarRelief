#![no_std]
// TODO: implement contract library entry point
mod disbursement;
mod identity_registry;

pub use crate::disbursement::DisbursementContract;
pub use crate::identity_registry::IdentityRegistryContract;
