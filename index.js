function isPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

function evenodd(num) {
    return num % 2 === 0 ? "even" : "odd";
}
console.log(isPrime(6));
console.log(evenodd(6));