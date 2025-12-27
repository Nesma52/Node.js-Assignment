function findKthPositive(arr, k) {
    let left = 0, right = arr.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        let missing = arr[mid] - (mid + 1);
        
        if (missing >= k) {
            right = mid - 1; 
        } else {
            left = mid + 1; 
        }
    }

    return left + k;
}

console.log(findKthPositive([2,3,4,7,11], 5)); 
console.log(findKthPositive([1,2,3,4], 2));  