export function groupAnagrams(strs :string[]):string[][]{
    const strMap = new Map<string, string[]>();

    for(let i=0;i<strs.length;i++){
      
       let sortedStr = strs[i].split("").sort().join("");
       const group = strMap.get(sortedStr) ?? []; 
       group.push(strs[i]);
       strMap.set(sortedStr,group)
    }
   
      

    return Array.from(strMap.values())
}