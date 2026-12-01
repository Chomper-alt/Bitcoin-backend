// utils/btcAddress.js
// Derives Native SegWit (P2WPKH, bc1q… / tb1q…) receiving addresses from the
// fee wallet's extended PUBLIC key. Public keys can only create addresses; they
// cannot spend. The site never holds the wallet's private keys or recovery phrase.
import { HDKey } from "@scure/bip32";
import { bech32 } from "@scure/base";
import { sha256 } from "@noble/hashes/sha2.js";
import { ripemd160 } from "@noble/hashes/legacy.js";

// Version bytes for the key formats wallets export (BIP32 / SLIP-132).
const KEY_FORMATS = {
  xpub: { version: 0x0488b21e, network: "mainnet" },
  zpub: { version: 0x04b24746, network: "mainnet" },
  tpub: { version: 0x043587cf, network: "testnet" },
  vpub: { version: 0x045f1cf6, network: "testnet" },
};

const HRP = { mainnet: "bc", testnet: "tb" }; // address prefix per network

/** Parse an account-level extended public key (xpub/zpub/tpub/vpub). */
export function parseExtendedKey(extendedKey) {
  const key = String(extendedKey || "").trim();
  const format = KEY_FORMATS[key.slice(0, 4)];
  // Private keys (xprv, tprv, ...) aren't in KEY_FORMATS, so they're rejected here.
  if (!format) throw new Error("Unsupported key: expected an xpub, zpub, tpub or vpub");
  const hd = HDKey.fromExtendedKey(key, { public: format.version, private: 0 });
  if (hd.privateKey) throw new Error("Private keys are never accepted");
  return { hd, network: format.network };
}

const p2wpkh = (publicKey, network) => {
  const program = ripemd160(sha256(publicKey));
  return bech32.encode(HRP[network], [0, ...bech32.toWords(program)]);
};

/**
 * Receiving address number `index` (path …/0/index from the account key).
 * @returns {{ address: string, index: number, network: string }}
 */
export function deriveReceiveAddress(extendedKey, index) {
  if (!Number.isInteger(index) || index < 0) throw new Error("Address index must be a non-negative integer");
  const { hd, network } = parseExtendedKey(extendedKey);
  const child = hd.deriveChild(0).deriveChild(index);
  return { address: p2wpkh(child.publicKey, network), index, network };
}
