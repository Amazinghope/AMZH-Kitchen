import  crypto from 'crypto'

const ALGO = 'aes-256-gcm'
const IV_BYTES = 12
const SALT_BYTES = 16
const KEY_LEN = 32

const PASSPHRASE = process.env.ENCRYPTION_PASSPHRASE || 'change me'

//Function to generate key
const generateKey = (passPhrase, salt) =>{
    return crypto.scryptSync(passPhrase, salt, KEY_LEN)
};

// Main Function to encrypt data
export const encrypt = (plainText) => {
 const salt = crypto.randomBytes(SALT_BYTES)
 const key = generateKey(PASSPHRASE, salt);
 const iv = crypto.randomBytes(IV_BYTES)
 // encrypt and store data in a variable 
 const cipher = crypto.createCipheriv(ALGO, key, iv)
 const encrypted = Buffer.concat([
    cipher.update(plainText, 'utf-8'),
    cipher.final()
 ]);

 //craet tag by calling authtag function
 const tag = cipher.getAuthTag();

 return {
    iv: iv.toString('hex'),
    salt: salt.toString('hex'),
    tag: tag.toString('hex'),
    cipherText: encrypted.toString('hex')
 }
}

export function decrypt(encryptedObj){
   const {salt, iv, tag, ciphertext} = encryptedObj;

   const key = deriveKey(PASSPHRASE, Buffer.from(salt, "hex"));
   const decipher = crypto.createDecipheriv(ALGO, key, Buffer.from(iv, "hex"))
   decipher.setAuthTag(Buffer.from(tag, "hex"))

   const decrypted = Buffer.concat([
     decipher.update(Buffer.from(ciphertext, "hex")),
     decipher.final(),
   ]);
   return decrypted.toString("utf-8")
}