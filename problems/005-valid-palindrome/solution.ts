export function isPalindrome(a: string): boolean{
    const clean = a.toLowerCase().replace(/[^a-z0-9]/g, "");
    const len = clean.length;
    for(let i=0;i<len/2;i++){
        if(clean[i]!==clean[len-1-i])
            return false
    }
    return true
}
const isAlphaNum = (ch: string) => /[a-z0-9]/i.test(ch);

export function isPalindromeO1(s: string): boolean {
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    while(left < right && !isAlphaNum(s[left]))
    {
        left++;
    }
    while(left < right && !isAlphaNum(s[right]))
    {
        right--;
    }
    if(s[left].toLowerCase() !== s[right].toLowerCase())
        return false;
    left++;
    right--;

  }
  return true;
}