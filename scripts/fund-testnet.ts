// TODO: implement testnet funding script
import { Keypair } from '@stellar/stellar-sdk';
import axios from 'axios';

async function fund(address: string) {
  console.log(`Funding ${address}...`);
  await axios.get(`https://friendbot.stellar.org?addr=${address}`);
}

const kp = Keypair.random();
fund(kp.publicKey());
