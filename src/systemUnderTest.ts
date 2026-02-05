export class SystemUnderTest {
    constructor() {
    }
    getMessage = (name: string) => {
        return `Hello ${name}`
    }
    fizzBuzz = (num: number) => {
        if ((num % 3 === 0 && num % 5 === 0) || (num.toString().includes('3') && num.toString().includes('5'))) {
            return 'FizzBuzz';
        } else if (num % 3 === 0 || num.toString().includes('3')) {
            return 'Fizz';
        } else if (num % 5 === 0 || num.toString().includes('5')) {
            return 'Buzz';
        } else {
            return num.toString();
        }
    }
}
