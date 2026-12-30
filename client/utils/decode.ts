import { PRIVATE_KEY, PUBLIC_KEY } from "../constants";
import bigInt from "big-integer";

export const decode = (encodedPass: string) => {
  let str = "";
  const e = bigInt(PRIVATE_KEY);

  const numArr: string[] = encodedPass.split(" ");

  for (const n of numArr) {
    const decoded = bigInt(n).modPow(e, PUBLIC_KEY);
    // @ts-expect-error
    str += String.fromCharCode(decoded);
  }
  return str;
};
