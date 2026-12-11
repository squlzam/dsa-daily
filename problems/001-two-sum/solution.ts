export function twoSum(nums: number[], target: number) :number[] {
    for(let i = 0;i<nums.length; i++)
    {
        for(let a=i+1; a<nums.length; a++)
        {
        
            if(nums[i] + nums[a] === target)
            {
                return [i,a];
            }
        }
    }
     return []
}
    export function twoSumFast(nums: number[], target: number) :number[] {
        const seen = new Map<number,number>();
        for(let i=0;i<nums.length;i++)
        {   
            let a = target - nums[i];
            if(seen.has(a))
                return [seen.get(a)!,i];
            seen.set(nums[i],i)
        }
        return [];
    }

