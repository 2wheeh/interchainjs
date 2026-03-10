import { Bip39 } from "./bip39.js";
import { Random } from "./random.js";
export { Bip39, EnglishMnemonic } from "./bip39.js";
export { HashFunction } from "./hash.js";
export { Hmac } from "./hmac.js";
export { Keccak256, keccak256 } from "./keccak.js";
export {
  Argon2id,
  Argon2idOptions,
  Ed25519,
  Ed25519Keypair,
  isArgon2idOptions,
  xchacha20NonceLength,
  Xchacha20poly1305Ietf,
} from "./libsodium.js";
export { Random } from "./random.js";
export { Ripemd160, ripemd160 } from "./ripemd.js";
export { Secp256k1, Secp256k1Keypair } from "./secp256k1.js";
export { ExtendedSecp256k1Signature, Secp256k1Signature } from "./secp256k1signature.js";
export { Sha256, sha256, Sha512, sha512 } from "./sha.js";
export {
  HdPath,
  pathToString,
  Slip10,
  Slip10Curve,
  slip10CurveFromString,
  Slip10RawIndex,
  Slip10Result,
  stringToPath,
} from "./slip10.js";


// Convenience helper to generate a BIP39 mnemonic from secure random entropy
export function generateMnemonic(entropyLength: number = 16): string {
  return Bip39.encode(Random.getBytes(entropyLength)).toString();
}
