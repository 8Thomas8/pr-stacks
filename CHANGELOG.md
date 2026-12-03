# Changelog

## [0.6.0](https://github.com/8Thomas8/pr-stacks/compare/v0.5.0...v0.6.0) (2026-12-03)


### Features

* **drawer:** show today, yesterday and the full date on review and commit times ([#39](https://github.com/8Thomas8/pr-stacks/issues/39)) ([1996909](https://github.com/8Thomas8/pr-stacks/commit/19969091a647cf122d4d4d02e90589fb3355bd8f))
* **list:** turn the list into a sortable table with hover actions ([#40](https://github.com/8Thomas8/pr-stacks/issues/40)) ([e788a01](https://github.com/8Thomas8/pr-stacks/commit/e788a0163ebf89e2ecf57b91943732b4b2e5f7da))
* **stacks:** keep the hidden PRs hint in view while scrolling ([#38](https://github.com/8Thomas8/pr-stacks/issues/38)) ([7e58f0e](https://github.com/8Thomas8/pr-stacks/commit/7e58f0ecfd2661dd67809ec96a25534a349d83ca))
* **stacks:** split sync button, ready-to-merge badge, approvals bar and arrow navigation ([#41](https://github.com/8Thomas8/pr-stacks/issues/41)) ([cb7f3b0](https://github.com/8Thomas8/pr-stacks/commit/cb7f3b00c50ba40fd25ccba839e48978de58d2be))
* **themes:** add five colour palettes with a picker in preferences ([#36](https://github.com/8Thomas8/pr-stacks/issues/36)) ([2b8c022](https://github.com/8Thomas8/pr-stacks/commit/2b8c0229414c95f9f6534faafc07954bc0168497))
* **ui:** clickable summary, inline review tag and approvals on cards, calmer toolbar and drawer ([#35](https://github.com/8Thomas8/pr-stacks/issues/35)) ([4e31463](https://github.com/8Thomas8/pr-stacks/commit/4e314633937160fe451bbef12bb6ade5907b539d))


### Bug Fixes

* **sync:** keep the repositories that loaded when another one fails ([#37](https://github.com/8Thomas8/pr-stacks/issues/37)) ([31f7cf5](https://github.com/8Thomas8/pr-stacks/commit/31f7cf521b4c657ab7f81cfe44b5d1dd4add0454))
* **ui:** raise control contrast, calm the animations and add CI shapes ([#34](https://github.com/8Thomas8/pr-stacks/issues/34)) ([e69e169](https://github.com/8Thomas8/pr-stacks/commit/e69e169070401b99d100930267091e483b525d5d))

## [0.5.0](https://github.com/8Thomas8/pr-stacks/compare/v0.4.0...v0.5.0) (2026-11-01)


### Features

* **api:** skip refetching repositories that have not changed ([#32](https://github.com/8Thomas8/pr-stacks/issues/32)) ([ab3370b](https://github.com/8Thomas8/pr-stacks/commit/ab3370b285f24bd9d3e245facbe93e80a04d4561))

## [0.4.0](https://github.com/8Thomas8/pr-stacks/compare/v0.3.0...v0.4.0) (2026-10-29)


### Features

* **drawer:** widen the drawer and enlarge its text ([#29](https://github.com/8Thomas8/pr-stacks/issues/29)) ([176c5c9](https://github.com/8Thomas8/pr-stacks/commit/176c5c9e429cbed541a41de87d45ff124688f0b5))
* **filters:** hide filtered PRs and mark the gaps they leave ([#30](https://github.com/8Thomas8/pr-stacks/issues/30)) ([8b33a26](https://github.com/8Thomas8/pr-stacks/commit/8b33a26d70df68eae73ea6c103b1a6838f8d3654))
* **notifications:** allow turning off GitHub notifications ([#31](https://github.com/8Thomas8/pr-stacks/issues/31)) ([3a29bba](https://github.com/8Thomas8/pr-stacks/commit/3a29bba4b9eb38fa1737345531261b17fcb26b20))
* **notify:** relay GitHub notifications and flag PRs that have unread ones ([#27](https://github.com/8Thomas8/pr-stacks/issues/27)) ([2d51652](https://github.com/8Thomas8/pr-stacks/commit/2d5165249ed3431874491e57d0ed096e696ef961))

## [0.3.0](https://github.com/8Thomas8/pr-stacks/compare/v0.2.0...v0.3.0) (2026-10-28)


### Features

* **api:** ignore rebase-only pushes when flagging stale reviews ([#24](https://github.com/8Thomas8/pr-stacks/issues/24)) ([74d308c](https://github.com/8Thomas8/pr-stacks/commit/74d308c927b69698f7a65492e76d8863516e72b2))
* **ui:** lighten the list, cards and filters ([#26](https://github.com/8Thomas8/pr-stacks/issues/26)) ([45ca280](https://github.com/8Thomas8/pr-stacks/commit/45ca28018a3b8fa412c929146b61e2154ac525be))

## [0.2.0](https://github.com/8Thomas8/pr-stacks/compare/v0.1.1...v0.2.0) (2026-10-26)


### Features

* **list:** rebuild the list view as a GitHub-style list with the stack tree ([#23](https://github.com/8Thomas8/pr-stacks/issues/23)) ([12f6831](https://github.com/8Thomas8/pr-stacks/commit/12f6831384e603716afba3c3afe2617ef69af798))
* **release:** attach SHA256 checksums to the release assets ([#22](https://github.com/8Thomas8/pr-stacks/issues/22)) ([249b222](https://github.com/8Thomas8/pr-stacks/commit/249b2222b197384da728c6dd3e54878700f126d5))
* **ui:** add a filter for PRs with unresolved comments ([#19](https://github.com/8Thomas8/pr-stacks/issues/19)) ([8c6e752](https://github.com/8Thomas8/pr-stacks/commit/8c6e7520e7f894d7d418e84a4cf1ba064ede3deb))


### Bug Fixes

* **api:** don't mark a PR approved while it has unresolved threads ([#21](https://github.com/8Thomas8/pr-stacks/issues/21)) ([606762e](https://github.com/8Thomas8/pr-stacks/commit/606762e1eb74e5f8f84520fc72cf5ac9a224fe5f))

## [0.1.1](https://github.com/8Thomas8/pr-stacks/compare/v0.1.0...v0.1.1) (2026-10-23)


### Bug Fixes

* **desktop:** keep nitro-dev's entry in nuxt dev ([#16](https://github.com/8Thomas8/pr-stacks/issues/16)) ([8a721ec](https://github.com/8Thomas8/pr-stacks/commit/8a721ec877ef3a61124b4c2071e956bdb7b18ef8))

## 0.1.0 (2026-10-23)


### Features

* **desktop:** run PR Stacks as an Electron desktop app ([#14](https://github.com/8Thomas8/pr-stacks/issues/14)) ([0cacd2b](https://github.com/8Thomas8/pr-stacks/commit/0cacd2b6d236e6279e8302f336c45ca6407769fa))
* **ui:** add a counter and a filter for highlighted new PRs ([#11](https://github.com/8Thomas8/pr-stacks/issues/11)) ([#12](https://github.com/8Thomas8/pr-stacks/issues/12)) ([dbbc832](https://github.com/8Thomas8/pr-stacks/commit/dbbc832577909461f5c92b13bcdaa937575296e5))
* **ui:** highlight PRs awaiting my review ([#2](https://github.com/8Thomas8/pr-stacks/issues/2)) ([997cc52](https://github.com/8Thomas8/pr-stacks/commit/997cc52564df61c34abcc562619ac95ece62f3b9))
* **ui:** isolate a PR's lineage ([#13](https://github.com/8Thomas8/pr-stacks/issues/13)) ([f9c8a25](https://github.com/8Thomas8/pr-stacks/commit/f9c8a25565579d3b910efa39bad90b75730498f1))
* **ui:** make the filter panel sticky with its own scroll ([#3](https://github.com/8Thomas8/pr-stacks/issues/3)) ([674ae43](https://github.com/8Thomas8/pr-stacks/commit/674ae43427c5782e94676692e07e106295b34c58))
* **ui:** render review comments as markdown ([#5](https://github.com/8Thomas8/pr-stacks/issues/5)) ([60a0972](https://github.com/8Thomas8/pr-stacks/commit/60a097232eb06fb3d5bfd9d905925ac1a3bc680a))
* **ui:** show PR creation and last update dates ([#7](https://github.com/8Thomas8/pr-stacks/issues/7)) ([#10](https://github.com/8Thomas8/pr-stacks/issues/10)) ([e3fe501](https://github.com/8Thomas8/pr-stacks/commit/e3fe50125041e7d942666745125f07da6292357c))
* **ui:** un-highlight PRs on hover or click ([#8](https://github.com/8Thomas8/pr-stacks/issues/8)) ([#9](https://github.com/8Thomas8/pr-stacks/issues/9)) ([ec2c2c3](https://github.com/8Thomas8/pr-stacks/commit/ec2c2c368f6977471be210b3e563bf278b71cb86))
