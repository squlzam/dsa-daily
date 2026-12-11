export function groupAnagrams(strs :string[]):string[][]{
    const strMap = new Map<string[], string>();

    for(let i=0;i<strs.length;i++){
      
       let sortedStr = strs[i].split("").sort().join("");
       strMap.set(strs[i],sortedStr)
    }
    return Array.from(strMap.values())
}