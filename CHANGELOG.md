# Change Log

All changes to the MageForge extension will be documented here.
If you have questions, feature requests or problems with this extention, please create an [issue on GitHub](https://github.com/OpenForgeProject/mageforge-vscode/issues).

## [0.11.1](https://github.com/OpenForgeProject/mageforge-vscode/compare/v0.11.0...v0.11.1) (2026-12-17)


### Maintenance

* **deps-dev:** bump the dev-dependencies group across 1 directory with 8 updates ([dd77c70](https://github.com/OpenForgeProject/mageforge-vscode/commit/dd77c7019ef78804b28854845452976ce89a421d))
* **deps-dev:** bump the dev-dependencies group across 1 directory with 8 updates ([0181857](https://github.com/OpenForgeProject/mageforge-vscode/commit/018185733c25d81326905fe6ab7a05aefe7c3f2f))

## [0.11.0](https://github.com/OpenForgeProject/mageforge-vscode/compare/v0.10.0...v0.11.0) (2026-11-30)


### Features

* ✨ highlight the new MageForge website with a prominent sidebar banner ([02d8bdb](https://github.com/OpenForgeProject/mageforge-vscode/commit/02d8bdbb8f2a5e975125ec64f61a14e88f7b88f4))
* 🌐 add a direct badge link to the MageForge website in the sidebar ([6b20027](https://github.com/OpenForgeProject/mageforge-vscode/commit/6b2002779edf72c6209365f562a17ea2dcee923e))


### Bug Fixes

* 🎨 display all quick action icons and open the feature request form ([d95125a](https://github.com/OpenForgeProject/mageforge-vscode/commit/d95125a984e8ad14a73bea601b2b9072ac20d9b1))
* 🏷️ prevent false update alerts when CLI versions start with v ([2adfe3c](https://github.com/OpenForgeProject/mageforge-vscode/commit/2adfe3c1c83b330004df6b1fdd768c7c25eca476))
* 🐳 support Docker Compose V2 and non-interactive PHP commands reliably ([96d7bd6](https://github.com/OpenForgeProject/mageforge-vscode/commit/96d7bd664581db9598e2d73693a0eb376678dbff))
* 📂 support relative Magento root paths and cross-platform template overrides ([e8eb7e3](https://github.com/OpenForgeProject/mageforge-vscode/commit/e8eb7e3df0ad01f36c189fd98999b9fd12ee37d1))
* 🔒 safely render quick actions and changelog release details ([d4a05f0](https://github.com/OpenForgeProject/mageforge-vscode/commit/d4a05f004075a5d91a58769068befae91adcbc2b))
* 🧩 keep quick actions consistent when removing or reordering items ([663875a](https://github.com/OpenForgeProject/mageforge-vscode/commit/663875aa3d80848f88b0420e22e997e3029e612e))
* 🧹 pass the selected theme when running Theme: Clean from the context menu ([04683b4](https://github.com/OpenForgeProject/mageforge-vscode/commit/04683b424fd6323ab112d23ad5cad7a32f28182e))


### Performance Improvements

* 📦 bundle icons for offline use and enforce HTTPS quick action links ([3e94b47](https://github.com/OpenForgeProject/mageforge-vscode/commit/3e94b47f9be26f2d65c5795649ab2231a972a137))
* 🚀 check MageForge CLI updates faster with cached native requests ([ed6e392](https://github.com/OpenForgeProject/mageforge-vscode/commit/ed6e3924ddf0512eb29d721c2856c0f6b9ba2aff))


### Code Refactoring

* ⚡ clean up webview listeners and prevent outdated command reloads ([8136847](https://github.com/OpenForgeProject/mageforge-vscode/commit/813684725156f32cc58f1bbd6548cd9a815bcda5))


### Maintenance

* 🧹 slim down extension package and update documentation ([5c140bf](https://github.com/OpenForgeProject/mageforge-vscode/commit/5c140bf3b3ac80257880a0733e29b8414463c9dd))
* **deps-dev:** bump the dev-dependencies group across 1 directory with 6 updates ([d9b0ed3](https://github.com/OpenForgeProject/mageforge-vscode/commit/d9b0ed3f16f32d7a5859487ff33e38e9dcefb4d8))
* **deps-dev:** bump the dev-dependencies group across 1 directory with 6 updates ([e4020c7](https://github.com/OpenForgeProject/mageforge-vscode/commit/e4020c7a794df3aa74a4f8e5ada3d9e84baaf0f8))
* **deps-dev:** bump the dev-dependencies group with 6 updates ([bf86bbc](https://github.com/OpenForgeProject/mageforge-vscode/commit/bf86bbc4aaa17ae2254c50fa03fe4c89a8e175ca))
* **deps-dev:** bump the dev-dependencies group with 6 updates ([3c68c74](https://github.com/OpenForgeProject/mageforge-vscode/commit/3c68c74861fcd10e75f45299e5ff08a5dbfa0d47))
* **deps:** bump shell-quote from 1.10.0 to 1.12.0 ([3447e01](https://github.com/OpenForgeProject/mageforge-vscode/commit/3447e012fafaa2b12df8fa5e0f92c66964e8986c))
* **deps:** bump shell-quote from 1.10.0 to 1.12.0 ([73594f9](https://github.com/OpenForgeProject/mageforge-vscode/commit/73594f9b2d4e12c6eea0d0701361261bcbf37657))

## [0.10.0](https://github.com/OpenForgeProject/mageforge-vscode/compare/v0.9.0...v0.10.0) (2026-08-26)


### Features

* add drag-and-drop functionality for quick actions ([7fd4bec](https://github.com/OpenForgeProject/mageforge-vscode/commit/7fd4bec714acd614c087d1fa6095c78b5d902a52))

## [0.9.0](https://github.com/OpenForgeProject/mageforge-vscode/compare/v0.8.0...v0.9.0) (2026-08-26)


### Features

* add quick actions management to MageForge ([75f7509](https://github.com/OpenForgeProject/mageforge-vscode/commit/75f7509818dfb239ca3cb6ed1d4a92180d045eac))
* add refresh commands functionality to command palette and view ([7d834eb](https://github.com/OpenForgeProject/mageforge-vscode/commit/7d834eb505b733299990b997047363f48a34ffab))
* implement dynamic list for available commands and themes on configuration change ([fd23e53](https://github.com/OpenForgeProject/mageforge-vscode/commit/fd23e53217ce3a5b71f28243d218feb13058154a))


### Bug Fixes

* improve template override command in context menu ([beb31b5](https://github.com/OpenForgeProject/mageforge-vscode/commit/beb31b5af459416ecd902246944a3d694a15c295))
* Themes-Refresh Button load infinite. ([4063e17](https://github.com/OpenForgeProject/mageforge-vscode/commit/4063e17626af4db6ec65635e9e7dc834a5378ab7))
* update pre-commit script permissions ([521c2ad](https://github.com/OpenForgeProject/mageforge-vscode/commit/521c2adfb142d63e5be85f2ceb0cb6ec4d838c39))
* update pre-commit script to include linting, formatting, and unit tests ([a1999fa](https://github.com/OpenForgeProject/mageforge-vscode/commit/a1999faefaa4e7a9671c62963c4e7f114d7437fc))


### Maintenance

* **deps-dev:** bump @types/vscode from 1.125.0 to 1.134.0 in the dev-dependencies group ([c8160a3](https://github.com/OpenForgeProject/mageforge-vscode/commit/c8160a38577e58a8ff91ba8924f674990aa2da9c))
* **deps-dev:** bump @types/vscode in the dev-dependencies group ([c895621](https://github.com/OpenForgeProject/mageforge-vscode/commit/c8956217d017570663cfb8ccd3cba944c7cb4ecc))

## [0.8.0](https://github.com/OpenForgeProject/mageforge-vscode/compare/v0.7.0...v0.8.0) (2026-08-12)


### Features

* add inline commands for theme build and watch in the themes view ([6a4e6a2](https://github.com/OpenForgeProject/mageforge-vscode/commit/6a4e6a2e9e55c092d988b49436d51c524841858d))
* add inline commands for theme build and watch in the themes view ([1fd6c19](https://github.com/OpenForgeProject/mageforge-vscode/commit/1fd6c19cb345810e445f77e8084e6042d83a0590))


### Bug Fixes

* handle user cancellation for quick actions ([930b1b5](https://github.com/OpenForgeProject/mageforge-vscode/commit/930b1b5c06fcc6bb78c6ff445fbfbcab060b4f86))
* handle user cancellation for quick actions ([4adc945](https://github.com/OpenForgeProject/mageforge-vscode/commit/4adc945892d1e45257d4430cccfac454fcf515ea))
* improve error handling with user-friendly messages in ThemesProvider ([1fd6c19](https://github.com/OpenForgeProject/mageforge-vscode/commit/1fd6c19cb345810e445f77e8084e6042d83a0590))


### Documentation

* add guidelines for writing effective commit messages ([13af4a2](https://github.com/OpenForgeProject/mageforge-vscode/commit/13af4a2485b4d7a62030586b83b148818ac1573d))
* expand guidelines on code quality and testing practices ([0f3b311](https://github.com/OpenForgeProject/mageforge-vscode/commit/0f3b311125f2fc608ee5e650a20ce762609276b8))

## [0.7.0](https://github.com/OpenForgeProject/mageforge-vscode/compare/v0.6.1...v0.7.0) (2026-08-12)


### Features

* add shell-quote dependency and improve command line argument handling ([a418eae](https://github.com/OpenForgeProject/mageforge-vscode/commit/a418eae578c392f657e411b7b553f50c03bf0fd7))
* implement integration tests for multiple OS and enhance test coverage ([e5f8f0e](https://github.com/OpenForgeProject/mageforge-vscode/commit/e5f8f0e7427af47030a02bd5311622a55b7c479a))
* implement URL validation for external links in webview messages ([a1a896d](https://github.com/OpenForgeProject/mageforge-vscode/commit/a1a896d48cd1578d10f122ea824fd9cca2aa6d49))
* limit displayed releases to 10 and add button for full changelog ([b0dc5a9](https://github.com/OpenForgeProject/mageforge-vscode/commit/b0dc5a9799672099d8f4424ae898db3e0e91f7e2))
* **tests:** add unit and integration tests for MageForge extension ([c67ae5d](https://github.com/OpenForgeProject/mageforge-vscode/commit/c67ae5dc5950337b50dd92b8ed042c88afe29ccd))
* **tests:** add unit and integration tests for MageForge extension ([7de6d9b](https://github.com/OpenForgeProject/mageforge-vscode/commit/7de6d9b939626bdcf8d5aadb1edaaccb00929ef2))


### Bug Fixes

* improve changelog update notification ([53b44d8](https://github.com/OpenForgeProject/mageforge-vscode/commit/53b44d8ddde580d0dff1dc8505f5f5729f1008fa))
* prevent update notification from reappearing on every activation ([5c4fd71](https://github.com/OpenForgeProject/mageforge-vscode/commit/5c4fd7175eb25f83301b7303f1eba6ab8ab36aee))


### Code Refactoring

* unify URL generation in tests using makeTestUrl function ([45a1340](https://github.com/OpenForgeProject/mageforge-vscode/commit/45a13402389b5bd30cdb34c198cbc967850d5d35))

## [0.6.1](https://github.com/OpenForgeProject/mageforge-vscode/compare/v0.6.0...v0.6.1) (2026-08-11)


### Bug Fixes

* format import statements and improve message formatting in activate function ([a7b6c61](https://github.com/OpenForgeProject/mageforge-vscode/commit/a7b6c616d5ebdaecd68ca1bf6f6d5ece5dbc27f6))

## [0.6.0](https://github.com/OpenForgeProject/mageforge-vscode/compare/v0.5.0...v0.6.0) (2026-08-11)


### Features

* add timeout handling for version checks in WelcomeViewProvider ([32c49ba](https://github.com/OpenForgeProject/mageforge-vscode/commit/32c49bafa3ed98d388361154d6732d3c2530c023))


### Bug Fixes

* MageForge version badge and update Button on VS Code Focus change ([30cb97f](https://github.com/OpenForgeProject/mageforge-vscode/commit/30cb97f47503378c6adc88f9f8a9048b180a96a3))


### Maintenance

* remove vsc-extension-quickstart.md file ([7cd4c1a](https://github.com/OpenForgeProject/mageforge-vscode/commit/7cd4c1a22e2343c77f42ec1b9ab2146a8c715597))

## [0.5.0](https://github.com/OpenForgeProject/mageforge-vscode/compare/v0.4.0...v0.5.0) (2026-08-11)


### Features

* add dependabot configuration for npm and GitHub Actions updates ([6f38f3a](https://github.com/OpenForgeProject/mageforge-vscode/commit/6f38f3ad94f92ffc42a9d433860bfba685f08308))
* add security policy documentation for MageForge ([954c1af](https://github.com/OpenForgeProject/mageforge-vscode/commit/954c1afa6c7c3d9350a5bf7204147283fddf18df))


### Bug Fixes

* escaping HTML attribute sanitization ([eb670ee](https://github.com/OpenForgeProject/mageforge-vscode/commit/eb670ee6cdcc967d877ce51dc5d82791d3894f69))
* improve formatting of release heading in changelog ([3f20fe7](https://github.com/OpenForgeProject/mageforge-vscode/commit/3f20fe7033560109dc6fef07678d1398e353169a))


### Documentation

* add Security Policy ([aa16cb7](https://github.com/OpenForgeProject/mageforge-vscode/commit/aa16cb7a8d3ac6ff1e393eccd27ee8de71c9afc6))

## [0.4.0](https://github.com/OpenForgeProject/mageforge-vscode/compare/v0.3.0...v0.4.0) (2026-08-10)


### Features

* add version check and update notification in welcome view ([59a296c](https://github.com/OpenForgeProject/mageforge-vscode/commit/59a296c38312911777cb6628a2e133749cc44da8))


### Bug Fixes

* enhance changelog styling ([ce0a940](https://github.com/OpenForgeProject/mageforge-vscode/commit/ce0a9402f71bdd68bf35f88384a20b0eb5131e24))
* enhance welcome view styling with accent glow ([2cc12c9](https://github.com/OpenForgeProject/mageforge-vscode/commit/2cc12c90aadddefc91c317206a030644fe891c07))
* update README to include CI, Release, Version, and License badges ([46c1c9a](https://github.com/OpenForgeProject/mageforge-vscode/commit/46c1c9a73dd641d27d35aa796638d6ce218fb1b4))

## [0.3.0](https://github.com/OpenForgeProject/mageforge-vscode/compare/v0.2.0...v0.3.0) (2026-08-10)


### Features

* add changelog viewer and update notification for extension updates ([b4d5aa7](https://github.com/OpenForgeProject/mageforge-vscode/commit/b4d5aa7d396072411d2af19cecff858800ac46ab))
* add feature request issue template for user suggestions ([1b60d4c](https://github.com/OpenForgeProject/mageforge-vscode/commit/1b60d4cf7ed9a4d55fe5a1ca665fa9f879a79c0a))
* add template override command and context menu ([1910681](https://github.com/OpenForgeProject/mageforge-vscode/commit/19106819011f89dfca0d0dbfb553dc581fb309de))
* enhance CI workflow with formatting check and diff display on failure ([be94155](https://github.com/OpenForgeProject/mageforge-vscode/commit/be94155ffcaf805262b3be99f4c8e527505c38f7))
* enhance welcome view with version info and quick action updates ([0f75c2b](https://github.com/OpenForgeProject/mageforge-vscode/commit/0f75c2b8d2c0b92fda50b8bf6436e55581cb8eca))
* update configuration settings for enhanced environment detection ([95f3da3](https://github.com/OpenForgeProject/mageforge-vscode/commit/95f3da324c7201f487d41bb08baafed0ccb4eb61))


### Bug Fixes

* remove unreleased section from CHANGELOG ([e4fcf92](https://github.com/OpenForgeProject/mageforge-vscode/commit/e4fcf920a17155fc497f7e77efc8df474335af0a))
* reuse existing terminal for running MageForge CLI commands ([aabdcac](https://github.com/OpenForgeProject/mageforge-vscode/commit/aabdcaca9b6ff48cb1d58b1c3d067d5322f86aeb))
* update issue links and add changelog link in welcome view ([1c07087](https://github.com/OpenForgeProject/mageforge-vscode/commit/1c070873206e277e52b92f91de78fa3959fc9b9d))


### Documentation

* update README with detailed features and configuration settings ([267c485](https://github.com/OpenForgeProject/mageforge-vscode/commit/267c485ee92b0fd20ed85cd739bd7f09bfbfcdd0))


### Maintenance

* update esbuild to version 0.28.2 and add mocha override ([4e053fe](https://github.com/OpenForgeProject/mageforge-vscode/commit/4e053fe3cfc33b1b30af776842aa8170b905f452))

## [0.2.0](https://github.com/OpenForgeProject/mageforge-vscode/compare/v0.1.0...v0.2.0) (2026-08-10)


### Features

* add logo asset and update package metadata ([07cf543](https://github.com/OpenForgeProject/mageforge-vscode/commit/07cf543543d194610196e3a8aacf8b05c8bcd0cf))
* add welcome view with quick actions and resources links ([17f45ba](https://github.com/OpenForgeProject/mageforge-vscode/commit/17f45ba6bca27a596dde529ec6fa33203af6a30d))
* enhance release workflow and update package metadata ([f86d364](https://github.com/OpenForgeProject/mageforge-vscode/commit/f86d36401044eb5fd9077231d190e379a1c09ce9))
* implement MageForge CLI commands and theme management features ([0e8ca20](https://github.com/OpenForgeProject/mageforge-vscode/commit/0e8ca20812255f9d8180646b97b2c579e9cd59e8))


### Bug Fixes

* update vscode test tooling for macOS CI ([c10f92f](https://github.com/OpenForgeProject/mageforge-vscode/commit/c10f92fa1131ab8101b3487208b6a9e521e38f9b))


### Maintenance

* add pre-commit hook with lint-staged ([631cf33](https://github.com/OpenForgeProject/mageforge-vscode/commit/631cf331ed41cf45097fec833c2ce63c4ebb1578))
* update Node.js version requirements and enhance README with development setup instructions ([a2b5102](https://github.com/OpenForgeProject/mageforge-vscode/commit/a2b5102c7901265dbc4e69cd6d222a7c5dbe3a24))

## [0.1.0] - 2026-08-10

- Initial release
