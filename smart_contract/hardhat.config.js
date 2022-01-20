require('@nomiclabs/hardhat-waffle');

module.exports = {
  solidity: '0.8.0',
  networks: {
    ropsten: {
      url: 'https://eth-ropsten.alchemyapi.io/v2/TIWrRTnK-4RlbwqioNg9rvdQL2yJHcXG',
      accounts: ['a271ec872c59a5b7128f80dc12fb0b72a6c2af359b470701bedee3d3b8295e5f'],
    },
  },
};