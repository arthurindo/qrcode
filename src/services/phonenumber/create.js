export default async function createPhoneNumber() {
  const ddd = Math.floor(Math.random() * 90) + 10;
  const number = Math.floor(10000000 + Math.random() * 90000000);

  const phoneNumber = `(${ddd}) 9${number}`;

  console.log("\n📱 Telefone gerado:");
  console.log(phoneNumber);
  console.log("");

  return phoneNumber;
}