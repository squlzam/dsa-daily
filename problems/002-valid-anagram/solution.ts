// export function isAnagram(s: string,t: string):boolean{
//     const count = new Map<string,number>();
//     if(s.length!==t.length)
//         return false;
//     for(let i=0;i<s.length;i++)
//     {
//         const current = count.get(s[i]) ?? 0;
//         count.set(s[i],current+1)
    
//     }
//     for(let i=0;i<t.length;i++)
//     {
//         const current = count.get(t[i]) ?? 0;
//         count.set(t[i],current - 1)
//         if(count.get(t[i]) < 0)
//             return false;
//     }
//     return true;
// }






export function isAnagram(s: string,t: string):boolean{
if(t.length !== s.length)
    return false;
const count = new Map<string,number>();
for(let i=0;i<s.length;i++)
{
    let current = count.get(s[i])?? 0
    count.set(s[i],current+1);
}
for(let i=0;i<t.length;i++)
{
   let current = count.get(t[i]) ?? 0
   count.set(t[i],current-1);
    if(current-1<0)
        return false;
     
}
return true
}














































