import { SystemUnderTest } from "../src/systemUnderTest"

let sut: SystemUnderTest;

beforeEach(() => {
    sut = new SystemUnderTest()
})

test("getMessage retourne 'Hello Monsieur Robitaille' pour l'argument 'Monsieur Robitaille'", () => {
    const result = sut.getMessage("Monsieur Robitaille")
    expect(result).toEqual("Hello Monsieur Robitaille");
})

// Tests de base de FizzBuzz
test("Un argument de 1 retourne 1", () => {
    const result = sut.fizzBuzz(1)
    expect(result).toEqual("1");
})
test("Un argument de 2 retourne 2", () => {
    const result = sut.fizzBuzz(2)
    expect(result).toEqual("2");
})
test("Un argument de 3 retourne Fizz", () => {
    const result = sut.fizzBuzz(3)
    expect(result).toEqual("Fizz");
})
test("Un argument de 6 retourne Fizz", () => {
    const result = sut.fizzBuzz(6)
    expect(result).toEqual("Fizz");
})
test("Un argument de 5 retourne Buzz", () => {
    const result = sut.fizzBuzz(5)
    expect(result).toEqual("Buzz");
})
test("Un argument de 10 retourne Buzz", () => {
    const result = sut.fizzBuzz(10)
    expect(result).toEqual("Buzz");
})
test("Un argument de 15 retourne FizzBuzz", () => {
    const result = sut.fizzBuzz(15)
    expect(result).toEqual("FizzBuzz");
})
test("Un argument de 30 retourne FizzBuzz", () => {
    const result = sut.fizzBuzz(30)
    expect(result).toEqual("FizzBuzz");
})

// Evolutions exigences
test("Un argument de 13 retourne Fizz car il contient le chiffre 3", () => {
    const result = sut.fizzBuzz(13)
    expect(result).toEqual("Fizz");
})
test("Un argument de 52 retourne Buzz car il contient le chiffre 5", () => {
    const result = sut.fizzBuzz(52)
    expect(result).toEqual("Buzz");
})
test("Un argument de 53 retourne FizzBuzz car il contient les chiffres 3 et 5", () => {
    const result = sut.fizzBuzz(53)
    expect(result).toEqual("FizzBuzz");
})