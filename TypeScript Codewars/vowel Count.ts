/*Return the number (count) of vowels in the given string.

We will consider a, e, i, o, u as vowels for this Kata (but not y).

The input string will only consist of lower case letters and/or spaces.*/
//solution
export class Kata {
  static getCount(str: string): number {
    // your code here
    const vowels = new Set(["a", "e", "i", "o", "u"]);
    return [...str].filter((elt: string) => vowels.has(elt.toLowerCase()))
      .length;
  }
}
