const { calculateItemTotal } = require("../../src/utils/cartUtils");


describe('calculateItemTotal', () => {
test("verifie le total", () => {
    // arrange
    const price = 10;
    const quantity = 2;
    // act
    const result = calculateItemTotal(price,quantity)
// assert
expect(result).toBe(4);

})


})
