export function isPalindrome(a: string): boolean{
    const clean = a.toLowerCase().replace(/[^a-z0-9]/g, "");
    const len = clean.length;
    for(let i=0;i<len/2;i++){
        if(clean[i]!==clean[len-1-i])
            return false
    }
    return true
}