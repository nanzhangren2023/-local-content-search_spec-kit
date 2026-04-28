module.exports = {
  preset: 'jest-preset-angular',
  setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
  testPathIgnorePatterns: ['<rootDir>/node_modules/', '<rootDir>/dist/'],
  coverageDirectory: 'coverage',
  collectCoverageFrom: [
    'src/renderer/app/**/*.ts',
    'src/main/**/*.ts',
    '!src/**/*.module.ts',
    '!src/main/index.ts'
  ],
  moduleNameMapper: {
    '@app/(.*)': '<rootDir>/src/renderer/app/$1',
    '@core/(.*)': '<rootDir>/src/renderer/app/core/$1',
    '@shared/(.*)': '<rootDir>/src/renderer/app/shared/$1',
    '@features/(.*)': '<rootDir>/src/renderer/app/features/$1',
    '@main/(.*)': '<rootDir>/src/main/$1',
    '@preload/(.*)': '<rootDir>/src/preload/$1'
  }
};