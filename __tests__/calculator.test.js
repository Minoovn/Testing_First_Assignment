import { divide } from "../src/calculator.js"

describe('divide',( ) => {
    it('Divide two numbers', () => {
        expect(divide(4,2)).toBe(2)
    })
    it('Throw an error if input a is not a number', () => {
        expect(() => divide('4',2)).toThrow('Both arguments must be numbers')
    })
    it('Throw an error if input b is not a number', () => {
        expect(() => divide(4,'2')).toThrow('Both arguments must be numbers')
    })
    it('Throw an error if input a is NaN', () => {
        expect(() => divide(NaN,2)).toThrow('Numbers cannot be NaN.')
    })
    it('Throw an error if input b is NaN', () => {
        expect(() => divide(4,NaN)).toThrow('Numbers cannot be NaN.')
    })
    it('Throw an error if dividing by zero', () => {
        expect(() => divide(4,0)).toThrow('Division by zero is not allowed.')
    })

})


{/*
import { add } from "../src/calculator.js"

describe('add',() => {
    it('Add two numbers', () => {
        expect(add(1,2)).toBe(3)
    })

    test('Boundary test using 0 and 10', () => {
        expect(add(0,10)).toBe(10)
    })

    it('Throw an error if input a is not a number', () => {
        expect(() => add('1',2)).toThrow('Add expects two numerical values')
    })

    it('Throw an error if input b is not a number', () => {
        expect(() => add(1,'2')).toThrow('Add expects two numerical values')
    })
    it('Throw an error if input a is NaN', () => {
        expect(() => add(NaN,2)).toThrow('Numbers cannot have Nan values')
    })

    it('Throw an error if input b is NaN', () => {
        expect(() => add(1,NaN)).toThrow('Numbers cannot have Nan values')
    })
    it('Throw an error if input a is less than 0', () => {
        expect(() => add(-1,2)).toThrow('a must be between 0 and 10')
    })
    it('Throw an error if input a is greater than 10', () => {
        expect(() => add(11,2)).toThrow('a must be between 0 and 10')
    })
    it('Throw an error if input b is less than 0', () => {
        expect(() => add(1,-1)).toThrow('b must be between 0 and 10')
    })
    it('Throw an error if input b is greater than 10', () => {
        expect(() => add(1,11)).toThrow('b must be between 0 and 10')
    })

})
*/}