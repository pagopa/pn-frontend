# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

# [2.28.0](https://github.com/pagopa/pn-frontend/compare/v2.28.0-RC.9...v2.28.0) (2026-12-02)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.28.0-RC.6](https://github.com/pagopa/pn-frontend/compare/v2.28.0-RC.5...v2.28.0-RC.6) (2026-11-26)

### Bug Fixes

* **A2-3528:** keep accessibility live region mounted ([1e90e9e](https://github.com/pagopa/pn-frontend/commit/1e90e9e41b6878e585acce043bc233bb5fbd885a))
* **PN-22537:** always use open envelope icon for viewed notifications ([#2250](https://github.com/pagopa/pn-frontend/issues/2250)) ([1f0080c](https://github.com/pagopa/pn-frontend/commit/1f0080cb5d58d67ebded5a5aa5735d307fa6e4a8))


# [2.28.0-RC.5](https://fbianchicodermine-GitHub/pagopa/pn-frontend/compare/v2.28.0-RC.4...v2.28.0-RC.5) (2026-11-26)

### Bug Fixes

* **PN-22446:** wrap text when too long in empty state page ([#2248](https://fbianchicodermine-GitHub/pagopa/pn-frontend/issues/2248)) ([88416e9](https://fbianchicodermine-GitHub/pagopa/pn-frontend/commits/88416e9d1dac560771776656dcab7fad1e8a2ccd))


# [2.28.0-RC.3](https://github.com/pagopa/pn-frontend/compare/v2.28.0-RC.2...v2.28.0-RC.3) (2026-11-23)

### Bug Fixes

* **PN-22378:** align timeline accordion font sizes with Figma ([#2231](https://github.com/pagopa/pn-frontend/issues/2231)) ([ebd8f81](https://github.com/pagopa/pn-frontend/commit/ebd8f81df9b9bd72a20cfd2d0b811ac72708f769))
* **PN-22452:** correct analog delivery status and content for multiple recipients ([#2233](https://github.com/pagopa/pn-frontend/issues/2233)) ([e0c48f1](https://github.com/pagopa/pn-frontend/commit/e0c48f1f01f5b1b9deb5dbd455e4dc8372a374d8))


# [2.28.0-RC.2](https://github.com/pagopa/pn-frontend/compare/v2.28.0-RC.1...v2.28.0-RC.2) (2026-11-19)

### Bug Fixes

* **A2-6010:** improve rows per page accessibility ([#2212](https://github.com/pagopa/pn-frontend/issues/2212)) ([12afd4e](https://github.com/pagopa/pn-frontend/commit/12afd4e244a54fed8b70629ead2c57ed8eaf6515))
* **A2-6025:** localize notification costs drawer close button ([#2213](https://github.com/pagopa/pn-frontend/issues/2213)) ([2bdb88f](https://github.com/pagopa/pn-frontend/commit/2bdb88f9e647cfdf47b0c396f1bae0134beb9b9e))
* **PN-21872:** handle missing PEC receipt in SendDigitalFeedbackStep (PF) ([#2218](https://github.com/pagopa/pn-frontend/issues/2218)) ([71a2f2e](https://github.com/pagopa/pn-frontend/commit/71a2f2e1601793f3b557409c737113ffafc3d53c))
* **PN-22028:** fix payment error alerts not updating on language change ([#2223](https://github.com/pagopa/pn-frontend/issues/2223)) ([9215fcd](https://github.com/pagopa/pn-frontend/commit/9215fcd58cc325f446599fea244f48c71986056c))


# [2.28.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.27.0...v2.28.0-RC.0) (2026-11-13)

### Bug Fixes

* **A2-6004:** replace new notification dot with an accessible icon and aria-label ([#2161](https://github.com/pagopa/pn-frontend/issues/2161)) ([e079718](https://github.com/pagopa/pn-frontend/commit/e079718b0ac894676c8738404ee51ff1c947d4f3))
* **A2-6028:** add focus-visible outline to notification timeline accordion header ([#2152](https://github.com/pagopa/pn-frontend/issues/2152)) ([ca48baa](https://github.com/pagopa/pn-frontend/commit/ca48baa01abcb991829430aa0c025190e0778987))
* **PN-21624:** handle informal notification payment cache (PF and PG) ([#2101](https://github.com/pagopa/pn-frontend/issues/2101)) ([a55b730](https://github.com/pagopa/pn-frontend/commit/a55b730a364cf580d337785b75d0fcd3d6ccc31c))
* **PN-21746:** remediate Dependabot security vulnerabilities ([#2168](https://github.com/pagopa/pn-frontend/issues/2168)) ([409444d](https://github.com/pagopa/pn-frontend/commit/409444d071cbb4af3e9f82d00385c4d3fa17e266))
* **PN-21746:** resolve undici and node-forge security vulnerabilities ([#2180](https://github.com/pagopa/pn-frontend/issues/2180)) ([1696af2](https://github.com/pagopa/pn-frontend/commit/1696af201b8f09a567e3ee0eaaf7ef4a3cef3367))
* **PN-21746:** update vulnerable dependencies ([#2163](https://github.com/pagopa/pn-frontend/issues/2163)) ([044ba40](https://github.com/pagopa/pn-frontend/commit/044ba40cf60be5e0c058eca3e8e5b509860656c2))
* **PN-21746:** upgrade Vitest to v3.2.6 to address security vulnerabilities ([#2157](https://github.com/pagopa/pn-frontend/issues/2157)) ([3e3f8c5](https://github.com/pagopa/pn-frontend/commit/3e3f8c56352c4f0b06ab5f9d9e3c946c44da7f93))
* **PN-21873:** solved button alignment in notification timeline ([#2195](https://github.com/pagopa/pn-frontend/issues/2195)) ([c093b71](https://github.com/pagopa/pn-frontend/commit/c093b711a76ce3851609fde10865e355c6454285))
* **PN-21913:** show sender email and PEC in informal notification detail ([#2205](https://github.com/pagopa/pn-frontend/issues/2205)) ([249527d](https://github.com/pagopa/pn-frontend/commit/249527ddfd99733cb34e212cbede683eb9db3bc8))
* **PN-22004:** show recipient copy for cancelled status and update unreachable legal fact copy in PF ([#2209](https://github.com/pagopa/pn-frontend/issues/2209)) ([ce82277](https://github.com/pagopa/pn-frontend/commit/ce82277e98b3be293511b8401b3ae8ab68b152ea))
* **PN-22005:** update content timeline ([#2169](https://github.com/pagopa/pn-frontend/issues/2169)) ([1806f22](https://github.com/pagopa/pn-frontend/commit/1806f224d13a97730c666cfeb37c8d13f66e3aba))
* **PN-22009:** add expand/collapse all groups button on delivering status ([#2172](https://github.com/pagopa/pn-frontend/issues/2172)) ([dd65202](https://github.com/pagopa/pn-frontend/commit/dd6520246d2c5a8f3ab74bf3a9cbc3bf26a4a0cf))

### Features

* **PN-21974:** adjusted delivered localization ([#2186](https://github.com/pagopa/pn-frontend/issues/2186)) ([155ea2d](https://github.com/pagopa/pn-frontend/commit/155ea2da28ce71394b8e6a8b19de2d45fdeb14fb))
* **PN-21980:** adjusted viewed localization ([#2193](https://github.com/pagopa/pn-frontend/issues/2193)) ([f72f37f](https://github.com/pagopa/pn-frontend/commit/f72f37f70ef768fa940296b7c538600f34a60427))
* **PN-22007:** adjusted notification detail page ([#2182](https://github.com/pagopa/pn-frontend/issues/2182)) ([0406fc1](https://github.com/pagopa/pn-frontend/commit/0406fc13fd2a8880c112b3c0a0b119084b75e157))
* **PN-22008:** group PEC timeline events by address ([#2166](https://github.com/pagopa/pn-frontend/issues/2166)) ([51fa991](https://github.com/pagopa/pn-frontend/commit/51fa991c622f6597e364bfcbb393b604f8e7befd))
* **PN-22037:** redirect PT users to the partner portal after token exchange ([#2176](https://github.com/pagopa/pn-frontend/issues/2176)) ([e7105b2](https://github.com/pagopa/pn-frontend/commit/e7105b2845b7128fe0293bf03a2e927a345f4f61))
* **PN-22150:** align timeline perfection links with delivery history and refine copy ([#2191](https://github.com/pagopa/pn-frontend/issues/2191)) ([d18be56](https://github.com/pagopa/pn-frontend/commit/d18be5677b7e0b50434e8125156b57e43687da72))


# [2.27.0](https://github.com/pagopa/pn-frontend/compare/v2.26.2...v2.27.0) (2026-10-14)

## [2.26.2](https://github.com/pagopa/pn-frontend/compare/v2.26.2-RC.0...v2.26.2) (2026-10-13)

**Note:** Version bump only for package @pagopa-pn/pn-commons





## [2.26.2-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.26.1...v2.26.2-RC.0) (2026-10-06)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.27.0-RC.6](https://github.com/pagopa/pn-frontend/compare/v2.27.0-RC.5...v2.27.0-RC.6) (2026-10-12)

### Bug Fixes

* **PN-21700:** handle missing PEC receipts in timeline ([#2134](https://github.com/pagopa/pn-frontend/issues/2134)) ([4b7a843](https://github.com/pagopa/pn-frontend/commit/4b7a8437bf76d9c37a220fe98784ebe8c9622e5a))
* **PN-21707:** update unreachable notification copy ([#2137](https://github.com/pagopa/pn-frontend/issues/2137)) ([8735954](https://github.com/pagopa/pn-frontend/commit/8735954e05bbb6cd315b830189e4a33f71cd40cc))
* **PN-21845:** show right copy when the delegated user views a notification ([#2130](https://github.com/pagopa/pn-frontend/issues/2130)) ([f040ad2](https://github.com/pagopa/pn-frontend/commit/f040ad28e6387007cd861d8b64bd0c7c198c9343))
* **PN-21855:** improve informal notification message spacing and update tests ([f896369](https://github.com/pagopa/pn-frontend/commit/f896369d6be7a2f772c10dfdb7a32002b07c34d6))
* **PN-21855:** select ComBo attachment disclaimer by recipient type in PA ([043008a](https://github.com/pagopa/pn-frontend/commit/043008a2b6be0775c975ca7e921880738e7f6643))


# [2.27.0-RC.5](https://github.com/pagopa/pn-frontend/compare/v2.27.0-RC.4...v2.27.0-RC.5) (2026-10-09)

### Bug Fixes

* **PN-21738:** show recipient access legal fact in returned to sender status ([#2132](https://github.com/pagopa/pn-frontend/issues/2132)) ([6c3bd19](https://github.com/pagopa/pn-frontend/commit/6c3bd1956eba3dc4cf2df36f604908ab41fd943e))


# [2.27.0-RC.4](https://github.com/pagopa/pn-frontend/compare/v2.27.0-RC.3...v2.27.0-RC.4) (2026-10-08)

### Bug Fixes

* **PN-21697:** remove PEC address from SCHEDULE_DIGITAL_WORKFLOW events ([#2122](https://github.com/pagopa/pn-frontend/issues/2122)) ([44ae8c1](https://github.com/pagopa/pn-frontend/commit/44ae8c191067054e5a3dbf2f2800cf98890c6d69))
* **PN-21713:** add anchors to perfection links ([#2117](https://github.com/pagopa/pn-frontend/issues/2117)) ([0cb1a22](https://github.com/pagopa/pn-frontend/commit/0cb1a224df233a30c6dabee4db4a0e7f0f9a5f40))
* **PN-21722:** campaign detail mobile layout ([#2127](https://github.com/pagopa/pn-frontend/issues/2127)) ([225884e](https://github.com/pagopa/pn-frontend/commit/225884e7137555285a460829f2ca4103c21fe93e))
* **PN-21729:** show custom SnackBar for unavailable legal fact ([#2120](https://github.com/pagopa/pn-frontend/issues/2120)) ([afdf5d4](https://github.com/pagopa/pn-frontend/commit/afdf5d4f6736b7a01ad5ed1d736c810152356b5e))
* **PN-21836:** set viewed and read tag for all channels in informal notification timeline ([#2126](https://github.com/pagopa/pn-frontend/issues/2126)) ([3602aa0](https://github.com/pagopa/pn-frontend/commit/3602aa0d36c0212517f1acdea458e135c3d60ca6))


# [2.27.0-RC.3](https://github.com/pagopa/pn-frontend/compare/v2.27.0-RC.2...v2.27.0-RC.3) (2026-10-07)

### Bug Fixes

* **PN-21725, PN-21733, PN-21735:** align informal notifications filters behaviour with legal notifications ([#2109](https://github.com/pagopa/pn-frontend/issues/2109)) ([214a1cd](https://github.com/pagopa/pn-frontend/commit/214a1cd202e0f2c88d0cdfe14ade9cc9b038859c))
* **PN-21745:** pick the right subject and enrich message of informal notification detail ([#2115](https://github.com/pagopa/pn-frontend/issues/2115)) ([17e96a3](https://github.com/pagopa/pn-frontend/commit/17e96a34e63e47729739b30d6003f0a05270fdf8))


# [2.27.0-RC.2](https://github.com/pagopa/pn-frontend/compare/v2.27.0-RC.1...v2.27.0-RC.2) (2026-10-05)

### Bug Fixes

* **PN-21692:** hide DELIVERING description in status box with new timeline copy ([#2096](https://github.com/pagopa/pn-frontend/issues/2096)) ([92b4d5e](https://github.com/pagopa/pn-frontend/commit/92b4d5e6827393ce2c1a3553c518dc484cfb3dc2))
* **PN-21696:** hide SERCQ SEND event descriptions with new timeline copy ([#2097](https://github.com/pagopa/pn-frontend/issues/2097)) ([ef732c5](https://github.com/pagopa/pn-frontend/commit/ef732c50dc6cd4262d54845e60222e7906564043))
* **PN-21732:** delegate view copy for timeline events and statuses ([#2108](https://github.com/pagopa/pn-frontend/issues/2108)) ([5a28191](https://github.com/pagopa/pn-frontend/commit/5a281917cb808f5c57e635201891bf94f63cd40c))


# [2.27.0-RC.1](https://github.com/pagopa/pn-frontend/compare/v2.27.0-RC.0...v2.27.0-RC.1) (2026-10-02)

### Features

* **PN-20352:** VIEWED copy for the delegate view ([#2093](https://github.com/pagopa/pn-frontend/issues/2093)) ([d46549c](https://github.com/pagopa/pn-frontend/commit/d46549c5da1febf69590b23a4a64e7d17f4c53a1))


# [2.27.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.26.1...v2.27.0-RC.0) (2026-09-29)

### Bug Fixes

* **A2-5901:** update component prop in title component ([#2046](https://github.com/pagopa/pn-frontend/issues/2046)) ([df49272](https://github.com/pagopa/pn-frontend/commit/df49272bb73ea91b35049ddee3174662c4134472))
* **PN-18449:** add boldness in alert when errors in payment ([#2040](https://github.com/pagopa/pn-frontend/issues/2040)) ([6f87c85](https://github.com/pagopa/pn-frontend/commit/6f87c85e263e750a01ab63c6c7cc05db0721fb42))
* **PN-19926:** add dialog when clicking download app io on desktop ([#2034](https://github.com/pagopa/pn-frontend/issues/2034)) ([239d609](https://github.com/pagopa/pn-frontend/commit/239d609df33aca1c64927f809ba6ae1535f08ac4))
* **PN-20838:** translate party role in header on footer language change ([#2017](https://github.com/pagopa/pn-frontend/issues/2017)) ([7da9918](https://github.com/pagopa/pn-frontend/commit/7da9918dd8bc7ac8cc5c9e83252a3df63782d10a))
* **PN-21198:** fix Youtube link in pre-login footer ([#2016](https://github.com/pagopa/pn-frontend/issues/2016)) ([81038f1](https://github.com/pagopa/pn-frontend/commit/81038f149ab0a9addf3a142fd6045785c503db3c))
* **PN-21375:** reset campaign communications filters and pagination when leaving campaign detail ([#2085](https://github.com/pagopa/pn-frontend/issues/2085)) ([daadc4b](https://github.com/pagopa/pn-frontend/commit/daadc4bcc16535bc94b75eead96c5faf21dca1ce))
* **PN-21492:** fix legal issues ([#2059](https://github.com/pagopa/pn-frontend/issues/2059)) ([15f5cd6](https://github.com/pagopa/pn-frontend/commit/15f5cd619bdc7462edb21a3ed328108cc4645ba1))

### Features

* **PN-19280:** add legalfact inline with the description of the timeline event ([#2056](https://github.com/pagopa/pn-frontend/issues/2056)) ([aee42b4](https://github.com/pagopa/pn-frontend/commit/aee42b496a196200fb6492ff9650e6433de71313))
* **PN-19280:** i18n overlay backend for the reworked timeline copy ([#2038](https://github.com/pagopa/pn-frontend/issues/2038)) ([47a6c65](https://github.com/pagopa/pn-frontend/commit/47a6c65a4a6c0ae39421a57f6c1b63c282349c3c))
* **PN-20236:** add campaigns list to PA ([#2049](https://github.com/pagopa/pn-frontend/issues/2049)) ([7d67bd0](https://github.com/pagopa/pn-frontend/commit/7d67bd04c87f3b8f4d96d285ffbb8a259a551576))
* **PN-20238:** Add ComBo detail to PA ([#2068](https://github.com/pagopa/pn-frontend/issues/2068)) ([a6f549c](https://github.com/pagopa/pn-frontend/commit/a6f549cb60dcae12b90dd58ff713b55d7a877e31))
* **PN-20352:** add perfection date and titles for digital failure and unreachable events ([#2063](https://github.com/pagopa/pn-frontend/issues/2063)) ([06d1b0f](https://github.com/pagopa/pn-frontend/commit/06d1b0f742628b4d117ab92149987233294c5266))
* **PN-20352:** add the perfection modes link to the timeline copy ([#2064](https://github.com/pagopa/pn-frontend/issues/2064)) ([660503b](https://github.com/pagopa/pn-frontend/commit/660503b24efb3c60fda2e466c8030d19b2100406))
* **PN-20352:** delivered status label ([#2078](https://github.com/pagopa/pn-frontend/issues/2078)) ([ca0e619](https://github.com/pagopa/pn-frontend/commit/ca0e619ea9362fdf0009f51dd4a58592d0af9d6c))
* **PN-20352:** generic copy for VIEWED status ([#2070](https://github.com/pagopa/pn-frontend/issues/2070)) ([a55350e](https://github.com/pagopa/pn-frontend/commit/a55350ee0433f3a4fc80b86eee55934693741f69))
* **PN-20352:** pass the PEC address to the schedule digital workflow description ([#2065](https://github.com/pagopa/pn-frontend/issues/2065)) ([ce88bfa](https://github.com/pagopa/pn-frontend/commit/ce88bfa322e04182cf132ef86b25a4db3601a585))
* **PN-21259:** added disclaimer to support form ([#2073](https://github.com/pagopa/pn-frontend/issues/2073)) ([28708f6](https://github.com/pagopa/pn-frontend/commit/28708f682a4ea1c264059f3fe2afc024a54850e0))
* **PN-21455:** PA - Informal notification timeline ([#2080](https://github.com/pagopa/pn-frontend/issues/2080)) ([29d6968](https://github.com/pagopa/pn-frontend/commit/29d6968ca0f099290bf52967f1cc59c5e36890f4))
* **PN-21564:** improve legal fact display in the notification timeline ([#2069](https://github.com/pagopa/pn-frontend/issues/2069)) ([0e1bfef](https://github.com/pagopa/pn-frontend/commit/0e1bfef3f31a118af7c9369a55d955089c8be5f5))
* **PN-21614:** warning snackbar for unavailable legal facts on cancelled notifications ([#2077](https://github.com/pagopa/pn-frontend/issues/2077)) ([d5a24a4](https://github.com/pagopa/pn-frontend/commit/d5a24a4bf991ba62f20c83ae3286860ee8d352fb))


## [2.26.1](https://github.com/pagopa/pn-frontend/compare/v2.26.1-RC.0...v2.26.1) (2026-09-21)

**Note:** Version bump only for package @pagopa-pn/pn-commons





## [2.26.1-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.26.0...v2.26.1-RC.0) (2026-09-18)

**Note:** Version bump only for package @pagopa-pn/pn-commons





## [2.25.1](https://fbianchicodermine-GitHub/pagopa/pn-frontend/compare/v2.25.1-RC.0...v2.25.1) (2026-09-16)

**Note:** Version bump only for package @pagopa-pn/pn-commons





## [2.25.1-RC.0](https://fbianchicodermine-GitHub/pagopa/pn-frontend/compare/v2.25.0...v2.25.1-RC.0) (2026-09-15)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.26.0-RC.6](https://github.com/pagopa/pn-frontend/compare/v2.26.0-RC.5...v2.26.0-RC.6) (2026-09-14)

### Bug Fixes

* **PN-21493:** adjusted timeline layout ([#2048](https://github.com/pagopa/pn-frontend/issues/2048)) ([c1aa0cf](https://github.com/pagopa/pn-frontend/commit/c1aa0cf60ccf91a360b815abfb4d439a80c20df9))


# [2.26.0-RC.4](https://github.com/pagopa/pn-frontend/compare/v2.26.0-RC.3...v2.26.0-RC.4) (2026-09-10)

### Bug Fixes

* **PN-21465:** show event description when timeline status differs from DELIVERING ([#2045](https://github.com/pagopa/pn-frontend/issues/2045)) ([d6af887](https://github.com/pagopa/pn-frontend/commit/d6af887b186aab3b8a6f174eb48e6b240d3815e8))


# [2.26.0-RC.3](https://github.com/pagopa/pn-frontend/compare/v2.26.0-RC.2...v2.26.0-RC.3) (2026-09-09)

### Bug Fixes

* **PN-20948:** fix boldness in sender contacts ([#2035](https://github.com/pagopa/pn-frontend/issues/2035)) ([cc90bba](https://github.com/pagopa/pn-frontend/commit/cc90bba547167237c3dae7d5757665c8e256902c))

### Features

* **PN-20767:** fix colors and add alerts ([#2032](https://github.com/pagopa/pn-frontend/issues/2032)) ([1d7f570](https://github.com/pagopa/pn-frontend/commit/1d7f570438ddcae07272a56a88dfc0f86a55e3ad))


# [2.26.0-RC.1](https://github.com/pagopa/pn-frontend/compare/v2.26.0-RC.0...v2.26.0-RC.1) (2026-09-04)

### Bug Fixes

* **PN-21374, PN-21339:** show recipient label on multi recipient notifications and fix background color of timeline page ([#2030](https://github.com/pagopa/pn-frontend/issues/2030)) ([cf2fdbc](https://github.com/pagopa/pn-frontend/commit/cf2fdbca3593bba169de9a9950e854c76d1b4842))

### Features

* **PN-20767:** add new illustrations ([#2029](https://github.com/pagopa/pn-frontend/issues/2029)) ([41cda9c](https://github.com/pagopa/pn-frontend/commit/41cda9cb7eb01142445da6103e1d4a0caf242c05))
* **PN-21141:** add MIBreadcrumbs on portals ([#2015](https://github.com/pagopa/pn-frontend/issues/2015)) ([0dc70c7](https://github.com/pagopa/pn-frontend/commit/0dc70c7297e063cdf302ff970d5314b060dc9918))


# [2.26.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.25.0...v2.26.0-RC.0) (2026-09-01)

### Bug Fixes

* **PN-20351:** timeline mobile layout ([#2026](https://github.com/pagopa/pn-frontend/issues/2026)) ([a85ce95](https://github.com/pagopa/pn-frontend/commit/a85ce952834509b73bbe518e2c9c9fd295ec04a2))
* **PN-20767:** apply wrap to all status chips ([73df114](https://github.com/pagopa/pn-frontend/commit/73df114aa7e821379a695368326a8bdbaefa3ff8))
* **PN-20767:** status chp wrap value instead of truncate ([1772339](https://github.com/pagopa/pn-frontend/commit/1772339c0fbfdc88c6a4074f80e4c377e8797d20))
* **PN-20885, PN-20959:** mobile layout and menu drawer ([#2002](https://github.com/pagopa/pn-frontend/issues/2002)) ([0c3b95f](https://github.com/pagopa/pn-frontend/commit/0c3b95f3189a49a7425602ac9ddee8137187d2e6))
* **PN-20948:** update weight and color in SenderContact ([464b62d](https://github.com/pagopa/pn-frontend/commit/464b62d5710fc3933ca755daf7e797f973139618))
* **PN-20958:** add break word to sender denomination in abstract paper ([#2011](https://github.com/pagopa/pn-frontend/issues/2011)) ([9f5e601](https://github.com/pagopa/pn-frontend/commit/9f5e601650bc30b739257763548e44f2943bf7ea))
* **PN-20974:** update format in static section ([#2009](https://github.com/pagopa/pn-frontend/issues/2009)) ([01bc734](https://github.com/pagopa/pn-frontend/commit/01bc734da05f0c7e5a9897c2c1560031d0cdfc47))

### Features

* **PN-20350:** PA - Rework timeline layout ([#1963](https://github.com/pagopa/pn-frontend/issues/1963)) ([f5a61ac](https://github.com/pagopa/pn-frontend/commit/f5a61acd07898191beef208320216f0cb8f86c05))
* **PN-20351:** PF/PG - Rework timeline layout ([#2004](https://github.com/pagopa/pn-frontend/issues/2004)) ([a71c245](https://github.com/pagopa/pn-frontend/commit/a71c2453b8829753273fc044ef90261e0f4c7e14))
* **PN-20356:** Implementation mix panel event for PF ([#1987](https://github.com/pagopa/pn-frontend/issues/1987)) ([15c0c5f](https://github.com/pagopa/pn-frontend/commit/15c0c5f769b0a187f215d5d004d4ab0f09a912ee))
* **PN-20357:** PG - Add Mixpanel tracking for ComBo notifications ([#1995](https://github.com/pagopa/pn-frontend/issues/1995)) ([eb07fb8](https://github.com/pagopa/pn-frontend/commit/eb07fb8d57cecb05b50117b5a25bd67d7828fe22))
* **PN-20778:** use aarDocumentAvailable for AAR download availability ([#2008](https://github.com/pagopa/pn-frontend/issues/2008)) ([7650e43](https://github.com/pagopa/pn-frontend/commit/7650e437463e7ca292d7fedbb6c29d2f703b795a))
* **PN-20865:** dismiss io.italia.it CDN for App IO download links ([43e2e17](https://github.com/pagopa/pn-frontend/commit/43e2e177b25a120673b36372e5980221b32a868a))


# [2.25.0](https://github.com/pagopa/pn-frontend/compare/v2.24.2...v2.25.0) (2026-08-06)



# [2.25.0-RC.5](https://github.com/pagopa/pn-frontend/compare/v2.25.0-RC.4...v2.25.0-RC.5) (2026-08-05)


### Bug Fixes

* **PN-21037:** add link to informal notification and update cancelled content ([#1988](https://github.com/pagopa/pn-frontend/issues/1988)) ([b17d12d](https://github.com/pagopa/pn-frontend/commit/b17d12d059a9cb46e6805b8922d7c47f5d9669b7))



# [2.25.0-RC.3](https://github.com/pagopa/pn-frontend/compare/v2.25.0-RC.2...v2.25.0-RC.3) (2026-08-04)


### Bug Fixes

* **PN-20849:** resolve PA notification list issues ([#1979](https://github.com/pagopa/pn-frontend/issues/1979)) ([c415550](https://github.com/pagopa/pn-frontend/commit/c415550b422e1678dbfefde7964ae3894fe6661a))
* **PN-20854:** resolve PA notification detail issues ([#1975](https://github.com/pagopa/pn-frontend/issues/1975)) ([5abb8a8](https://github.com/pagopa/pn-frontend/commit/5abb8a813e34b728da60af9b1dcbcd9140e37167))
* **PN-20931:** preserve PG unread notifications indicator after refresh ([#1980](https://github.com/pagopa/pn-frontend/issues/1980)) ([57804fd](https://github.com/pagopa/pn-frontend/commit/57804fddd5bfbd0127b829eeab19a90385b183f1))
* **PN-20933:** PG - added missed localization for not available tag ([#1978](https://github.com/pagopa/pn-frontend/issues/1978)) ([8884762](https://github.com/pagopa/pn-frontend/commit/88847622dc1984b50379e509e57ed11079a79673))
* **PN-20934:** fix logo link ([#1982](https://github.com/pagopa/pn-frontend/issues/1982)) ([be32592](https://github.com/pagopa/pn-frontend/commit/be325926e35111329be27dbe05fa983089295ba5))
* **PN-20934:** update logo and spaces in Abstract Paper ([#1983](https://github.com/pagopa/pn-frontend/issues/1983)) ([6d8c50e](https://github.com/pagopa/pn-frontend/commit/6d8c50e4058eb97542b4ff1f7f4ea81245d82618))
* **PN-20950:** show F24 section when there are only payments of this type ([#1976](https://github.com/pagopa/pn-frontend/issues/1976)) ([e015327](https://github.com/pagopa/pn-frontend/commit/e0153276baaecece226b561bf0ad269375f57774))



# [2.25.0-RC.2](https://github.com/pagopa/pn-frontend/compare/v2.25.0-RC.1...v2.25.0-RC.2) (2026-07-30)


### Bug Fixes

* **PN-20748:** update content and tag ([#1970](https://github.com/pagopa/pn-frontend/issues/1970)) ([5447854](https://github.com/pagopa/pn-frontend/commit/54478544a9512e6a19e615e08d5712cf947eb0aa))
* **PN-20848:** Add missing static sections to PF informal notification details ([#1969](https://github.com/pagopa/pn-frontend/issues/1969)) ([d5debf5](https://github.com/pagopa/pn-frontend/commit/d5debf5f35e5ec0f011e6fe3d17af0c7f6176f51))



# [2.25.0-RC.1](https://github.com/pagopa/pn-frontend/compare/v2.25.0-RC.0...v2.25.0-RC.1) (2026-07-27)


### Bug Fixes

* **PN-20240:** fix PA notification detail recipients rendering ([#1966](https://github.com/pagopa/pn-frontend/issues/1966)) ([4a61efd](https://github.com/pagopa/pn-frontend/commit/4a61efdd82ccbccb27e5a77eb8566c1179fc9884))
* **PN-20781:** hide "new attachment" timeline message when the analog event has no attachments ([#1958](https://github.com/pagopa/pn-frontend/issues/1958)) ([759d10c](https://github.com/pagopa/pn-frontend/commit/759d10cc10b8182fe0b367385c3ca3b65ebfc6d9))



# [2.25.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.24.1...v2.25.0-RC.0) (2026-07-24)


### Bug Fixes

* **A2-2339:** improve mobile contact accordion a11y ([#1930](https://github.com/pagopa/pn-frontend/issues/1930)) ([937d4da](https://github.com/pagopa/pn-frontend/commit/937d4da0c0e14b0cba1689e4255869d134aa349f))
* **PN-20130:** use children instead of description on MIAlert  ([#1934](https://github.com/pagopa/pn-frontend/issues/1934)) ([2350d4f](https://github.com/pagopa/pn-frontend/commit/2350d4f16c3f1d615af5074e034783d1aeebb37d))
* **PN-20242:** adjust AbstractPaper top margin for informal notifications ([#1961](https://github.com/pagopa/pn-frontend/issues/1961)) ([6f12a21](https://github.com/pagopa/pn-frontend/commit/6f12a218e9912d4ebe3e85e58b83424c84003ab7))
* **PN-20645:** fix link "security" in footer ([#1949](https://github.com/pagopa/pn-frontend/issues/1949)) ([96d9f7c](https://github.com/pagopa/pn-frontend/commit/96d9f7cf59eb019c90ff764e84a9a8a270ebba9a))


### Features

* **PN-20239:** Align PA notifications list with new layout ([#1953](https://github.com/pagopa/pn-frontend/issues/1953)) ([910bcf7](https://github.com/pagopa/pn-frontend/commit/910bcf7bf2d4453a9f5f07f7db5528827b1a5c96))
* **PN-20240:** Update PA notification detail layout for legal communications ([#1962](https://github.com/pagopa/pn-frontend/issues/1962)) ([d156cc3](https://github.com/pagopa/pn-frontend/commit/d156cc39a41aa4be33920e65d77fd6ccc4af888f))
* **PN-20241:** add new notifications badge on side menu ([#1944](https://github.com/pagopa/pn-frontend/issues/1944)) ([620c3df](https://github.com/pagopa/pn-frontend/commit/620c3df8eac6c2a6df8b9860f7e44f07405b8452))
* **PN-20241:** implement filter by notification type ([#1956](https://github.com/pagopa/pn-frontend/issues/1956)) ([08818c5](https://github.com/pagopa/pn-frontend/commit/08818c5a13b83ff1bfdb0f894ec8f298b8307b20))
* **PN-20241:** update notification list for recipient users ([#1936](https://github.com/pagopa/pn-frontend/issues/1936)) ([186b0e0](https://github.com/pagopa/pn-frontend/commit/186b0e05b7842c88acd6f7f23e45ccce234526f4))
* **PN-20243:** implemented MIBoxedModule ([#1955](https://github.com/pagopa/pn-frontend/issues/1955)) ([e7860c7](https://github.com/pagopa/pn-frontend/commit/e7860c7288fdfff889ed69d99f0335a1580f4ded))
* **PN-20243:** PF - rework legal notification detail ([#1928](https://github.com/pagopa/pn-frontend/issues/1928)) ([f854760](https://github.com/pagopa/pn-frontend/commit/f854760b6cd6d3c741f79ec57fe8ba58445040bf))
* **PN-20698:** PG - rework notification detail page ([#1954](https://github.com/pagopa/pn-frontend/issues/1954)) ([46a2697](https://github.com/pagopa/pn-frontend/commit/46a26979d1363883c957fde87c75294e875eee20))
* **PN-20748:** [legal-PF/PG] update content ([#1957](https://github.com/pagopa/pn-frontend/issues/1957)) ([a883f44](https://github.com/pagopa/pn-frontend/commit/a883f44728071349e355eefff833801e98c15855))





# [2.25.0-RC.5](https://github.com/pagopa/pn-frontend/compare/v2.25.0-RC.4...v2.25.0-RC.5) (2026-08-05)


### Bug Fixes

* **PN-21037:** add link to informal notification and update cancelled content ([#1988](https://github.com/pagopa/pn-frontend/issues/1988)) ([b17d12d](https://github.com/pagopa/pn-frontend/commit/b17d12d059a9cb46e6805b8922d7c47f5d9669b7))





# [2.25.0-RC.3](https://github.com/pagopa/pn-frontend/compare/v2.25.0-RC.2...v2.25.0-RC.3) (2026-08-04)


### Bug Fixes

* **PN-20849:** resolve PA notification list issues ([#1979](https://github.com/pagopa/pn-frontend/issues/1979)) ([c415550](https://github.com/pagopa/pn-frontend/commit/c415550b422e1678dbfefde7964ae3894fe6661a))
* **PN-20854:** resolve PA notification detail issues ([#1975](https://github.com/pagopa/pn-frontend/issues/1975)) ([5abb8a8](https://github.com/pagopa/pn-frontend/commit/5abb8a813e34b728da60af9b1dcbcd9140e37167))
* **PN-20931:** preserve PG unread notifications indicator after refresh ([#1980](https://github.com/pagopa/pn-frontend/issues/1980)) ([57804fd](https://github.com/pagopa/pn-frontend/commit/57804fddd5bfbd0127b829eeab19a90385b183f1))
* **PN-20933:** PG - added missed localization for not available tag ([#1978](https://github.com/pagopa/pn-frontend/issues/1978)) ([8884762](https://github.com/pagopa/pn-frontend/commit/88847622dc1984b50379e509e57ed11079a79673))
* **PN-20934:** fix logo link ([#1982](https://github.com/pagopa/pn-frontend/issues/1982)) ([be32592](https://github.com/pagopa/pn-frontend/commit/be325926e35111329be27dbe05fa983089295ba5))
* **PN-20934:** update logo and spaces in Abstract Paper ([#1983](https://github.com/pagopa/pn-frontend/issues/1983)) ([6d8c50e](https://github.com/pagopa/pn-frontend/commit/6d8c50e4058eb97542b4ff1f7f4ea81245d82618))
* **PN-20950:** show F24 section when there are only payments of this type ([#1976](https://github.com/pagopa/pn-frontend/issues/1976)) ([e015327](https://github.com/pagopa/pn-frontend/commit/e0153276baaecece226b561bf0ad269375f57774))





# [2.25.0-RC.2](https://fbianchicodermine-github/pagopa/pn-frontend/compare/v2.25.0-RC.1...v2.25.0-RC.2) (2026-07-30)


### Bug Fixes

* **PN-20748:** update content and tag ([#1970](https://fbianchicodermine-github/pagopa/pn-frontend/issues/1970)) ([5447854](https://fbianchicodermine-github/pagopa/pn-frontend/commit/54478544a9512e6a19e615e08d5712cf947eb0aa))
* **PN-20848:** Add missing static sections to PF informal notification details ([#1969](https://fbianchicodermine-github/pagopa/pn-frontend/issues/1969)) ([d5debf5](https://fbianchicodermine-github/pagopa/pn-frontend/commit/d5debf5f35e5ec0f011e6fe3d17af0c7f6176f51))





## [2.25.0-RC.1](https://github.com/pagopa/pn-frontend/compare/v2.25.0-RC.0...v2.25.1-RC.0) (2026-07-27)


### Bug Fixes

* **PN-20240:** fix PA notification detail recipients rendering ([#1966](https://github.com/pagopa/pn-frontend/issues/1966)) ([4a61efd](https://github.com/pagopa/pn-frontend/commit/4a61efdd82ccbccb27e5a77eb8566c1179fc9884))
* **PN-20781:** hide "new attachment" timeline message when the analog event has no attachments ([#1958](https://github.com/pagopa/pn-frontend/issues/1958)) ([759d10c](https://github.com/pagopa/pn-frontend/commit/759d10cc10b8182fe0b367385c3ca3b65ebfc6d9))





# [2.25.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.24.1...v2.25.0) (2026-07-24)


### Bug Fixes

* **A2-2339:** improve mobile contact accordion a11y ([#1930](https://github.com/pagopa/pn-frontend/issues/1930)) ([937d4da](https://github.com/pagopa/pn-frontend/commit/937d4da0c0e14b0cba1689e4255869d134aa349f))
* **PN-20130:** use children instead of description on MIAlert  ([#1934](https://github.com/pagopa/pn-frontend/issues/1934)) ([2350d4f](https://github.com/pagopa/pn-frontend/commit/2350d4f16c3f1d615af5074e034783d1aeebb37d))
* **PN-20242:** adjust AbstractPaper top margin for informal notifications ([#1961](https://github.com/pagopa/pn-frontend/issues/1961)) ([6f12a21](https://github.com/pagopa/pn-frontend/commit/6f12a218e9912d4ebe3e85e58b83424c84003ab7))
* **PN-20645:** fix link "security" in footer ([#1949](https://github.com/pagopa/pn-frontend/issues/1949)) ([96d9f7c](https://github.com/pagopa/pn-frontend/commit/96d9f7cf59eb019c90ff764e84a9a8a270ebba9a))


### Features

* **PN-20239:** Align PA notifications list with new layout ([#1953](https://github.com/pagopa/pn-frontend/issues/1953)) ([910bcf7](https://github.com/pagopa/pn-frontend/commit/910bcf7bf2d4453a9f5f07f7db5528827b1a5c96))
* **PN-20240:** Update PA notification detail layout for legal communications ([#1962](https://github.com/pagopa/pn-frontend/issues/1962)) ([d156cc3](https://github.com/pagopa/pn-frontend/commit/d156cc39a41aa4be33920e65d77fd6ccc4af888f))
* **PN-20241:** add new notifications badge on side menu ([#1944](https://github.com/pagopa/pn-frontend/issues/1944)) ([620c3df](https://github.com/pagopa/pn-frontend/commit/620c3df8eac6c2a6df8b9860f7e44f07405b8452))
* **PN-20241:** implement filter by notification type ([#1956](https://github.com/pagopa/pn-frontend/issues/1956)) ([08818c5](https://github.com/pagopa/pn-frontend/commit/08818c5a13b83ff1bfdb0f894ec8f298b8307b20))
* **PN-20241:** update notification list for recipient users ([#1936](https://github.com/pagopa/pn-frontend/issues/1936)) ([186b0e0](https://github.com/pagopa/pn-frontend/commit/186b0e05b7842c88acd6f7f23e45ccce234526f4))
* **PN-20243:** implemented MIBoxedModule ([#1955](https://github.com/pagopa/pn-frontend/issues/1955)) ([e7860c7](https://github.com/pagopa/pn-frontend/commit/e7860c7288fdfff889ed69d99f0335a1580f4ded))
* **PN-20243:** PF - rework legal notification detail ([#1928](https://github.com/pagopa/pn-frontend/issues/1928)) ([f854760](https://github.com/pagopa/pn-frontend/commit/f854760b6cd6d3c741f79ec57fe8ba58445040bf))
* **PN-20698:** PG - rework notification detail page ([#1954](https://github.com/pagopa/pn-frontend/issues/1954)) ([46a2697](https://github.com/pagopa/pn-frontend/commit/46a26979d1363883c957fde87c75294e875eee20))
* **PN-20748:** [legal-PF/PG] update content ([#1957](https://github.com/pagopa/pn-frontend/issues/1957)) ([a883f44](https://github.com/pagopa/pn-frontend/commit/a883f44728071349e355eefff833801e98c15855))





## [2.24.2](https://github.com/pagopa/pn-frontend/compare/v2.24.2-RC.0...v2.24.2) (2026-08-06)

**Note:** Version bump only for package @pagopa-pn/pn-commons





## [2.24.2-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.24.1...v2.24.2-RC.0) (2026-08-06)


### Features

* **PN-20886:** implemented statistics maintenance alert ([#1990](https://github.com/pagopa/pn-frontend/issues/1990)) ([4760e5e](https://github.com/pagopa/pn-frontend/commit/4760e5e72daa91d636e2f9e28b9094df45bb1114))





## [2.24.1](https://fbianchicodermine-github/pagopa/pn-frontend/compare/v2.24.1-RC.0...v2.24.1) (2026-07-08)

**Note:** Version bump only for package @pagopa-pn/pn-commons





## [2.24.1-RC.0](https://fbianchicodermine-github/pagopa/pn-frontend/compare/v2.24.0...v2.24.1-RC.0) (2026-07-07)


### Bug Fixes

* **PN-20522:** validate comma in name from spid ([#1941](https://fbianchicodermine-github/pagopa/pn-frontend/issues/1941)) ([0537242](https://fbianchicodermine-github/pagopa/pn-frontend/commit/053724229c1b2973640a9916c261fad8f55b7425))





# [2.24.0](https://github.com/pagopa/pn-frontend/compare/v2.24.0-RC.4...v2.24.0) (2026-06-22)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.24.0-RC.2](https://github.com/pagopa/pn-frontend/compare/v2.24.0-RC.1...v2.24.0-RC.2) (2026-06-16)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.24.0-RC.1](https://github.com/pagopa/pn-frontend/compare/v2.24.0-RC.0...v2.24.0-RC.1) (2026-06-09)


### Features

* **PN-19310:** migrate alerts to MIAlert ([#1914](https://github.com/pagopa/pn-frontend/issues/1914)) ([3ca9b6f](https://github.com/pagopa/pn-frontend/commit/3ca9b6f48a6570581834b3137c6ea68525a1ca6a))





# [2.24.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.23.0...v2.24.0-RC.0) (2026-06-08)


### Bug Fixes

* **PN-19419:** enhance mixpanel tracking with transport option ([#1891](https://github.com/pagopa/pn-frontend/issues/1891)) ([1b348c5](https://github.com/pagopa/pn-frontend/commit/1b348c544325972a9ab8a31394ade9e5aa4f7f86))
* **PN-19455:** show error on payment if retrieval ID is expired ([#1907](https://github.com/pagopa/pn-frontend/issues/1907)) ([ab5d8ef](https://github.com/pagopa/pn-frontend/commit/ab5d8ef2db493d9f7c719141fc96b3235953bf92))
* **PN-20014:** update translations of MISpidSelectOIDialog and track mixpanel event of unavailable IDP ([#1919](https://github.com/pagopa/pn-frontend/issues/1919)) ([ef9ada9](https://github.com/pagopa/pn-frontend/commit/ef9ada9aa9d1033d1250e6851435943269ffcc0d))


### Features

* **PN-19759:** Add Mixpanel functional tracking foundation ([#1893](https://github.com/pagopa/pn-frontend/issues/1893)) ([2d1b877](https://github.com/pagopa/pn-frontend/commit/2d1b8777c6476b48323cf147123fec586663099b))
* **PN-19761:** mixpanel event tracking (PG) ([#1910](https://github.com/pagopa/pn-frontend/issues/1910)) ([f36328a](https://github.com/pagopa/pn-frontend/commit/f36328a05ab4ffdc5824935b7a351e6a12b77cb0))
* **PN-19856:** implement section for fac-simile document ([#1895](https://github.com/pagopa/pn-frontend/issues/1895)) ([22b5dc7](https://github.com/pagopa/pn-frontend/commit/22b5dc7b013f020e18e8b74e21a7a809601a359c))
* **PN-19905:** add new header to set language for createOrUpdateAddress action ([#1888](https://github.com/pagopa/pn-frontend/issues/1888)) ([0a8e431](https://github.com/pagopa/pn-frontend/commit/0a8e4310034a805f972632e866022425a0793eb6))
* **PN-20014:** import new MISpidSelectOIDialog component from mui-italia ([#1902](https://github.com/pagopa/pn-frontend/issues/1902)) ([4f97aa7](https://github.com/pagopa/pn-frontend/commit/4f97aa79508f529b49e7b67eb66b24f938895433))





# [2.23.0](https://github.com/pagopa/pn-frontend/compare/v2.23.0-RC.4...v2.23.0) (2026-05-06)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.23.0-RC.2](https://github.com/pagopa/pn-frontend/compare/v2.22.3...v2.23.0-RC.2) (2026-04-29)

**Note:** Version bump only for package @pagopa-pn/pn-commons





## [2.22.3](https://github.com/pagopa/pn-frontend/compare/v2.22.3-RC.0...v2.22.3) (2026-04-24)

**Note:** Version bump only for package @pagopa-pn/pn-commons





## [2.22.3-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.22.2...v2.22.3-RC.0) (2026-04-24)


### Bug Fixes

* **PN-19560:** remove drty data saved in localStorage ([af5e10f](https://github.com/pagopa/pn-frontend/commit/af5e10f6093c3dd87327fe4ea5b09dba08271422))





# [2.23.0-RC.1](https://github.com/pagopa/pn-frontend/compare/v2.23.0-RC.0...v2.23.0-RC.1) (2026-04-23)


### Features

* **PN-19528:** track onboarding Mixpanel events ([#1836](https://github.com/pagopa/pn-frontend/issues/1836)) ([df88d6d](https://github.com/pagopa/pn-frontend/commit/df88d6d0bf68285854facc02a39c112ee3e01987))





# [2.23.0-RC.0](https://fbianchicodermine-github/pagopa/pn-frontend/compare/v2.22.2...v2.23.0-RC.0) (2026-04-22)


### Bug Fixes

* **PN-18939:** manage long values in tables ([#1802](https://fbianchicodermine-github/pagopa/pn-frontend/issues/1802)) ([363789c](https://fbianchicodermine-github/pagopa/pn-frontend/commit/363789c361efc1f33c03085fff5c61efbe3ed7a0))
* **PN-18940, PN-19055:** improve notification detail table layout for long values ([#1797](https://fbianchicodermine-github/pagopa/pn-frontend/issues/1797)) ([76f1920](https://fbianchicodermine-github/pagopa/pn-frontend/commit/76f19203dd47ac55784fd293589c7c262816a3e0))
* **PN-19097:** keep ToS confirm button enabled and show inline validation error ([#1803](https://fbianchicodermine-github/pagopa/pn-frontend/issues/1803)) ([302037e](https://fbianchicodermine-github/pagopa/pn-frontend/commit/302037e3ff5f14ffd2abca23da748f5c5f210e42))


### Features

* **PN-11774:** use optional path param in new api key ([#1809](https://fbianchicodermine-github/pagopa/pn-frontend/issues/1809)) ([3a13539](https://fbianchicodermine-github/pagopa/pn-frontend/commit/3a1353925e78061fc4a38c8ead2ad16d0de05263))
* **PN-18743:** Port NotificationCostBanner to PG ([#1791](https://fbianchicodermine-github/pagopa/pn-frontend/issues/1791)) ([c8252a8](https://fbianchicodermine-github/pagopa/pn-frontend/commit/c8252a8f9616a9065a8daf2edbbfe694b30abdfb))
* **PN-18800:** Inject UTM params for AAR QR code and TPP landing ([#1774](https://fbianchicodermine-github/pagopa/pn-frontend/issues/1774)) ([ad3ce7f](https://fbianchicodermine-github/pagopa/pn-frontend/commit/ad3ce7f5eeefe31cf85f67884c848158546bc30a))
* **PN-18981:** edit user validation schema in order to allow support user login ([#1790](https://fbianchicodermine-github/pagopa/pn-frontend/issues/1790)) ([3c0e62b](https://fbianchicodermine-github/pagopa/pn-frontend/commit/3c0e62b911309a917f76f918aac9acceeecaba49))
* **PN-18982:** adapt UI for support users by hiding routes and actions ([#1796](https://fbianchicodermine-github/pagopa/pn-frontend/issues/1796)) ([96ed747](https://fbianchicodermine-github/pagopa/pn-frontend/commit/96ed747f37876a6088093d0f6389d2d87ba22b7a))
* **PN-19006:** add SERCQ service practice statement link on footer ([#1804](https://fbianchicodermine-github/pagopa/pn-frontend/issues/1804)) ([654a848](https://fbianchicodermine-github/pagopa/pn-frontend/commit/654a848ab5605dbec7e6c55f96516a9313ffe7ec))
* **PN-19285:** courtesy contacts onboarding wizard ([#1825](https://fbianchicodermine-github/pagopa/pn-frontend/issues/1825)) ([f63ca77](https://fbianchicodermine-github/pagopa/pn-frontend/commit/f63ca7726e27d8e1d32af7b48540dc7505238402))
* **PN-19286:** add digital domicile onboarding wizard ([#1827](https://fbianchicodermine-github/pagopa/pn-frontend/issues/1827)) ([6df383e](https://fbianchicodermine-github/pagopa/pn-frontend/commit/6df383eba02ba6cdab88801c2c54a1a818477a15))
* **PN-19289:** abort multiple calls to payment api ([#1815](https://fbianchicodermine-github/pagopa/pn-frontend/issues/1815)) ([a5a05bd](https://fbianchicodermine-github/pagopa/pn-frontend/commit/a5a05bdd30dcb028894fa20be9c1c9b56c1a9a76))
* **PN-19481:** update empty state to handle onboarding flow ([#1833](https://fbianchicodermine-github/pagopa/pn-frontend/issues/1833)) ([6e2e530](https://fbianchicodermine-github/pagopa/pn-frontend/commit/6e2e530e98c15fdcf034f76c5536c14d19176dc1))





## [2.22.2](https://fbianchicodermine-github/pagopa/pn-frontend/compare/v2.22.2-RC.0...v2.22.2) (2026-04-13)

**Note:** Version bump only for package @pagopa-pn/pn-commons





## [2.22.2-RC.0](https://fbianchicodermine-github/pagopa/pn-frontend/compare/v2.22.1...v2.22.2-RC.0) (2026-04-13)

### Bug Fixes

* **PN-19354:** extend name regex to support extended Unicode characters ([#1820](https://github.com/pagopa/pn-frontend/pull/1820))





## [2.22.1](https://github.com/pagopa/pn-frontend/compare/v2.22.1-RC.0...v2.22.1) (2026-04-08)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.22.0](https://github.com/pagopa/pn-frontend/compare/v2.22.0-RC.4...v2.22.0) (2026-03-23)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.22.0-RC.4](https://github.com/pagopa/pn-frontend/compare/v2.22.0-RC.3...v2.22.0-RC.4) (2026-03-17)


### Bug Fixes

* **PN-18989:** update mui-italia RC version to fix MIAlert icon position ([#1787](https://github.com/pagopa/pn-frontend/issues/1787)) ([d2ed8f0](https://github.com/pagopa/pn-frontend/commit/d2ed8f02783fe8e3c0c6510dd24003828a6065d9))





# [2.22.0-RC.1](https://github.com/pagopa/pn-frontend/compare/v2.22.0-RC.0...v2.22.0-RC.1) (2026-03-12)


### Features

* **PN-18585:** [CTA INPS] differentiate the contents based on the status of the registered letter ([#1772](https://github.com/pagopa/pn-frontend/issues/1772)) ([8aa9f97](https://github.com/pagopa/pn-frontend/commit/8aa9f97545c12875aa297952c00af72d4303f7e4))
* **PN-18719:** track Mixpanel events of notification cost details ([#1785](https://github.com/pagopa/pn-frontend/issues/1785)) ([e993aea](https://github.com/pagopa/pn-frontend/commit/e993aea251e3aef7b248d8e899223ce4f55c8639))





# [2.22.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.21.0...v2.22.0-RC.0) (2026-03-10)


### Bug Fixes

* **A2-2313:** fix footer company info for a11y ([#1747](https://github.com/pagopa/pn-frontend/issues/1747)) ([f2a88b0](https://github.com/pagopa/pn-frontend/commit/f2a88b045175c2cf11c636588a18023ca91447a1))
* **A2-2344:** fix stepper wizard accessibility ([#1775](https://github.com/pagopa/pn-frontend/issues/1775)) ([5da3a39](https://github.com/pagopa/pn-frontend/commit/5da3a392c5127d2ee8b3d6c3a9ad679a7f1944f4))
* **A2-2362:** use CodeInput label prop in CodeModal for a11y ([#1764](https://github.com/pagopa/pn-frontend/issues/1764)) ([91d8b5c](https://github.com/pagopa/pn-frontend/commit/91d8b5c444883f308a913914c015b08f857001c0))
* **PN-16106, PN-16097:** avoid text overflow on FileInput component ([#1742](https://github.com/pagopa/pn-frontend/issues/1742)) ([39c9ca7](https://github.com/pagopa/pn-frontend/commit/39c9ca7313bc7a29edd10aba0234492bb0ff1270))
* **PN-16975:** Tighten email validation rejecting numeric TLDs ([#1767](https://github.com/pagopa/pn-frontend/issues/1767)) ([cc448a3](https://github.com/pagopa/pn-frontend/commit/cc448a3bd2d75b6ed73340bdf357dc53bf258325))
* **PN-18024:** normalize filters to lastDate and align tests for Statistics ([#1751](https://github.com/pagopa/pn-frontend/issues/1751)) ([d15f021](https://github.com/pagopa/pn-frontend/commit/d15f021048e8975a00890da528477b839a4d6333))
* **PN-18325:** localize language names in footer language selector ([#1750](https://github.com/pagopa/pn-frontend/issues/1750)) ([d687e9c](https://github.com/pagopa/pn-frontend/commit/d687e9c4dad1570389d9a0c5d01d0326c4909ce7))
* **PN-18844:** moved alert for saturated pec ([#1778](https://github.com/pagopa/pn-frontend/issues/1778)) ([a0b9cef](https://github.com/pagopa/pn-frontend/commit/a0b9cefbe106691a7cd09951e7778c61557af220))


### Features

* **PN-18115:** removed internal date management from notification list ([#1759](https://github.com/pagopa/pn-frontend/issues/1759)) ([766f680](https://github.com/pagopa/pn-frontend/commit/766f680ff5626643b90837d9a9882cea66322cc5))
* **PN-18582:** implement bottom sheet with notification costs details ([#1763](https://github.com/pagopa/pn-frontend/issues/1763)) ([2de4b8a](https://github.com/pagopa/pn-frontend/commit/2de4b8a7fc9c0f7472fa52a1ec51068c1e1ac76f))





# [2.21.0](https://fbianchicodermine-github/pagopa/pn-frontend/compare/v2.21.0-RC.6...v2.21.0) (2026-02-17)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.21.0-RC.5](https://github.com/pagopa/pn-frontend/compare/v2.21.0-RC.4...v2.21.0-RC.5) (2026-02-10)


### Bug Fixes

* **PN-18305, PN-18309, PN-18314, PN-18318, PN-18350:** resolve NotificationCostBanner bugs (closing, copy, visibility rules) ([#1753](https://github.com/pagopa/pn-frontend/issues/1753)) ([a8cf8d2](https://github.com/pagopa/pn-frontend/commit/a8cf8d2d4e5c2292250b4a9f2d30f5b40e4213a7))





# [2.21.0-RC.3](https://github.com/pagopa/pn-frontend/compare/v2.21.0-RC.2...v2.21.0-RC.3) (2026-02-03)


### Bug Fixes

* **PN-18241:** remove NOTIFICATION_TIMELINE_REWORKED from notification filters status ([#1740](https://github.com/pagopa/pn-frontend/issues/1740)) ([ec51798](https://github.com/pagopa/pn-frontend/commit/ec51798def0d9d2ee3035fd521766fc1d1340b6f))





# [2.21.0-RC.2](https://github.com/pagopa/pn-frontend/compare/v2.21.0-RC.1...v2.21.0-RC.2) (2026-02-02)


### Features

* **PN-17686:** Add notification cost banner ([#1736](https://github.com/pagopa/pn-frontend/issues/1736)) ([8693fb6](https://github.com/pagopa/pn-frontend/commit/8693fb698f33f9295f715d7a55c85462c937a495))





# [2.21.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.20.0...v2.21.0-RC.0) (2026-01-27)


### Bug Fixes

* **pn-14093:** Announce filter results to screen readers on dashboard ([#1717](https://github.com/pagopa/pn-frontend/issues/1717)) ([21436b5](https://github.com/pagopa/pn-frontend/commit/21436b51be4673f06aa8f434bd0bb6a46e91574e))
* **PN-16970:** add index on duplicated key on step ([#1732](https://github.com/pagopa/pn-frontend/issues/1732)) ([3f7c70f](https://github.com/pagopa/pn-frontend/commit/3f7c70f3ef11aa800edc35a7eadfc809215123eb))
* **PN-17265:** add custom error message when all payments are unavailable ([#1737](https://github.com/pagopa/pn-frontend/issues/1737)) ([14a55cf](https://github.com/pagopa/pn-frontend/commit/14a55cfd164a8d73f3e8abcc58a558f7a9022058))
* **PN-17541:** show errors below date fields in notifications list ([#1731](https://github.com/pagopa/pn-frontend/issues/1731)) ([953ad28](https://github.com/pagopa/pn-frontend/commit/953ad28483673c3a2722c02deafffaeb4065f93d))
* **PN-17706:** replaced landing image to prevent button shift on mobile devices ([#1735](https://github.com/pagopa/pn-frontend/issues/1735)) ([94887dd](https://github.com/pagopa/pn-frontend/commit/94887dd986625cf1ce84e437d0d98d55d13a6949))





# [2.20.0](https://github.com/pagopa/pn-frontend/compare/v2.19.2...v2.20.0) (2025-12-12)



# [2.20.0-RC.2](https://github.com/pagopa/pn-frontend/compare/v2.20.0-RC.1...v2.20.0-RC.2) (2025-12-03)


### Bug Fixes

* **pn-13252:** added localized aria-labels ([#1711](https://github.com/pagopa/pn-frontend/issues/1711)) ([35da626](https://github.com/pagopa/pn-frontend/commit/35da6262b9db320e2b354eff43253ed38c8242b4))
* **pn-13252:** fixed autocomplete accessibility ([#1710](https://github.com/pagopa/pn-frontend/issues/1710)) ([b3dd26e](https://github.com/pagopa/pn-frontend/commit/b3dd26e2db62d8d9ae0dd5317896333ddf5c44c0))



# [2.20.0-RC.1](https://github.com/pagopa/pn-frontend/compare/v2.20.0-RC.0...v2.20.0-RC.1) (2025-12-02)



# [2.20.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.19.1...v2.20.0-RC.0) (2025-11-28)


### Bug Fixes

* **PN-15723:** Handle user validation failure after token-exchange ([#1687](https://github.com/pagopa/pn-frontend/issues/1687)) ([e694d1b](https://github.com/pagopa/pn-frontend/commit/e694d1baa2a3b5bc985e245377f1b926806a5763))
* **PN-15842:** fixed long description problem in notification detail ([#1704](https://github.com/pagopa/pn-frontend/issues/1704)) ([40d0684](https://github.com/pagopa/pn-frontend/commit/40d0684a30b3683d83d88203215535d551ed3252))
* **pn-16635:** update mui-italia to v2.0.0 to resolve CodeInput a11y issues and build size ([#1707](https://github.com/pagopa/pn-frontend/issues/1707)) ([235ef5a](https://github.com/pagopa/pn-frontend/commit/235ef5ab617eaba57ccab257ae28e60eee6d653d))


### Features

* **PN-15928:** increased denomination max length to 88 characters ([#1700](https://github.com/pagopa/pn-frontend/issues/1700)) ([897604e](https://github.com/pagopa/pn-frontend/commit/897604e1589b636f64d9b9d28f574fce59db694f))
* **PN-16963:** VOC banner ([#1694](https://github.com/pagopa/pn-frontend/issues/1694)) ([3530437](https://github.com/pagopa/pn-frontend/commit/3530437b610eff16236442934ee9f2c0715a1422))
* **PN-17010:** create landing page for TPP payments ([#1681](https://github.com/pagopa/pn-frontend/issues/1681)) ([0e5d9d9](https://github.com/pagopa/pn-frontend/commit/0e5d9d9ad9ceb506c57920ce6eda4bfb694e7311))
* **PN-17013:** handle PSP that doesn't integrate payment process ([#1695](https://github.com/pagopa/pn-frontend/issues/1695)) ([4b89b55](https://github.com/pagopa/pn-frontend/commit/4b89b55c009c47702c9905c52e173d15ef34c98f))
* **PN-17014:** update layout of TPP payment box ([#1698](https://github.com/pagopa/pn-frontend/issues/1698)) ([136e5f4](https://github.com/pagopa/pn-frontend/commit/136e5f4769ae9dbf274a4bc86ad56f59c4ba34c4))
* **PN-17015:** add amount query parameter to get TPP payment URL API ([#1699](https://github.com/pagopa/pn-frontend/issues/1699)) ([c1577e3](https://github.com/pagopa/pn-frontend/commit/c1577e33d53dadb033af83e223eec3fc14821b03))





## [2.19.2](https://github.com/pagopa/pn-frontend/compare/v2.19.2-RC.0...v2.19.2) (2025-12-12)

**Note:** Version bump only for package @pagopa-pn/pn-commons





## [2.19.2-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.19.1...v2.19.2-RC.0) (2025-12-10)


### Bug Fixes

* **PN-17566:** stabilize global loading overlay with concurrent requests ([#1714](https://github.com/pagopa/pn-frontend/issues/1714)) ([7afa75c](https://github.com/pagopa/pn-frontend/commit/7afa75cd30042a868a1e2066a49ed7a5e910275b))





## [2.19.1](https://github.com/pagopa/pn-frontend/compare/v2.19.0...v2.19.1) (2025-11-12)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.19.0](https://github.com/pagopa/pn-frontend/compare/v2.19.0-RC.5...v2.19.0) (2025-11-07)

**Note:** Version bump only for package @pagopa-pn/pn-commons






# [2.19.0-RC.4](https://github.com/pagopa/pn-frontend/compare/v2.19.0-RC.3...v2.19.0-RC.4) (2025-11-06)


### Features

* **PN-17094:** track Mixpanel events with two properties ([#1680](https://github.com/pagopa/pn-frontend/issues/1680)) ([a36c5d8](https://github.com/pagopa/pn-frontend/commit/a36c5d8faee21e069fca11648592806259233d84))






# [2.19.0-RC.3](https://github.com/pagopa/pn-frontend/compare/v2.19.0-RC.2...v2.19.0-RC.3) (2025-11-03)


### Bug Fixes

* **pn-16917:** fixed links to tos and privacy pages ([#1669](https://github.com/pagopa/pn-frontend/issues/1669)) ([b3f147b](https://github.com/pagopa/pn-frontend/commit/b3f147bc4dbbb6ed7e9b22db7bed4d7be66587e0))






# [2.19.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.18.0...v2.19.0-RC.0) (2025-10-13)


### Bug Fixes

* **PN-16259:** pass translated label in Header component ([#1635](https://github.com/pagopa/pn-frontend/issues/1635)) ([e056736](https://github.com/pagopa/pn-frontend/commit/e0567368b4ba95ec11ef499f68c70d67dbee3030))
* **PN-16387:** properly handle email deletion when SERCQ is enabled ([#1647](https://github.com/pagopa/pn-frontend/issues/1647)) ([4aa7bc7](https://github.com/pagopa/pn-frontend/commit/4aa7bc70cdae6c6f88614e8883a2915c758b1541))
* **PN-16621:** avoid call api logout if token is expired on session guard ([#1649](https://github.com/pagopa/pn-frontend/issues/1649)) ([6ed1c9d](https://github.com/pagopa/pn-frontend/commit/6ed1c9d059c2862b4104cde813d1787c2c0e5e3c))


### Features

* **PN-16659:** update content of thank you page during PEC activation ([#1654](https://github.com/pagopa/pn-frontend/issues/1654)) ([69e6bea](https://github.com/pagopa/pn-frontend/commit/69e6beabd74ea732c48d3d5ebd1b47bff84f285f))





# [2.18.0](https://github.com/pagopa/pn-frontend/compare/v2.18.0-RC.4...v2.18.0) (2025-09-17)

**Note:** Version bump only for package @pagopa-pn/pn-commons






# [2.18.0-RC.4](https://github.com/pagopa/pn-frontend/compare/v2.18.0-RC.3...v2.18.0-RC.4) (2025-09-15)


### Bug Fixes

* **PN-16263:** fix CodeInput 'jumping caret bug' on Android ([#1642](https://github.com/pagopa/pn-frontend/issues/1642)) ([9a6e434](https://github.com/pagopa/pn-frontend/commit/9a6e4345909df4f8d6c3e1570a8e86d0e4b69d99))






# [2.18.0-RC.3](https://github.com/pagopa/pn-frontend/compare/v2.18.0-RC.2...v2.18.0-RC.3) (2025-09-09)


### Bug Fixes

* **PN-16269:** show OTP error when modal is open and reset state on close on AcceptDelegationModal (PG) ([#1637](https://github.com/pagopa/pn-frontend/issues/1637)) ([7928516](https://github.com/pagopa/pn-frontend/commit/7928516882f1bf9c9353cbb45c10e4c570ead4a0))






# [2.18.0-RC.2](https://github.com/pagopa/pn-frontend/compare/v2.18.0-RC.1...v2.18.0-RC.2) (2025-09-05)


### Bug Fixes

* **PN-16258:** move accessibilityLink in single configuration file ([#1634](https://github.com/pagopa/pn-frontend/issues/1634)) ([3e0f832](https://github.com/pagopa/pn-frontend/commit/3e0f832d0944658b616c9164222692b75122dab1))





# [2.18.0-RC.1](https://github.com/pagopa/pn-frontend/compare/v2.18.0-RC.0...v2.18.0-RC.1) (2025-09-04)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.18.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.17.1...v2.18.0-RC.0) (2025-09-03)


### Bug Fixes

* **PN-13213:** add hidden label to payment Radio button to improve component a11y ([#1606](https://github.com/pagopa/pn-frontend/issues/1606)) ([#1624](https://github.com/pagopa/pn-frontend/issues/1624)) ([ee72d57](https://github.com/pagopa/pn-frontend/commit/ee72d57f33819d4d6c527c7c22f544a4741b9928))
* **PN-14794:** do not render component if inactivity handler is disabled ([#1627](https://github.com/pagopa/pn-frontend/issues/1627)) ([2bef451](https://github.com/pagopa/pn-frontend/commit/2bef451d80f5dd6bbe0217bb377536a4f3b40043))
* **pn-14794:** handle user inactivity ([#1620](https://github.com/pagopa/pn-frontend/issues/1620)) ([ef957f1](https://github.com/pagopa/pn-frontend/commit/ef957f1a5fac27739c6b358c408e3d85ed485140))


### Features

* **PN-15517:** refactor SessionGuard in PF app ([#1603](https://github.com/pagopa/pn-frontend/issues/1603)) ([04ca6b3](https://github.com/pagopa/pn-frontend/commit/04ca6b30d4d5f09c8252ee4a316a9d6ddec1e3df))





## [2.17.1](https://github.com/pagopa/pn-frontend/compare/v2.17.1-RC.2...v2.17.1) (2025-08-08)

**Note:** Version bump only for package @pagopa-pn/pn-commons





## [2.17.1-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.17.0...v2.17.1-RC.0) (2025-07-31)


### Bug Fixes

* **PN-15402:** track new events of SERCQ ([#1595](https://github.com/pagopa/pn-frontend/issues/1595)) ([5f3d540](https://github.com/pagopa/pn-frontend/commit/5f3d540eb35d614dd119fdb11d5d820d271347e9))





# [2.17.0](https://github.com/pagopa/pn-frontend/compare/v2.17.0-RC.2...v2.17.0) (2025-07-24)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.17.0-RC.2](https://github.com/pagopa/pn-frontend/compare/v2.17.0-RC.1...v2.17.0-RC.2) (2025-07-21)





## [2.16.2](https://github.com/pagopa/pn-frontend/compare/v2.16.2-RC.3...v2.16.2) (2025-07-16)

**Note:** Version bump only for package @pagopa-pn/pn-commons





## [2.16.2-RC.2](https://github.com/pagopa/pn-frontend/compare/v2.16.2-RC.1...v2.16.2-RC.2) (2025-07-15)

**Note:** Version bump only for package @pagopa-pn/pn-commons





## [2.16.2-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.16.1...v2.16.2-RC.0) (2025-07-14)


### Bug Fixes

* **pn-15401:** update email and sms removal flow ([#1579](https://github.com/pagopa/pn-frontend/issues/1579)) ([9245bdd](https://github.com/pagopa/pn-frontend/commit/9245bdd1657b0e76a0a2742e2d5921941eef7484))


### Features

* **pn-15398:** Rework on SERCQ wizard navigation buttons ([#1573](https://github.com/pagopa/pn-frontend/issues/1573)) ([6e929bf](https://github.com/pagopa/pn-frontend/commit/6e929bfd3f3278a326adefdcd03a9c0d43617b97))
* **pn-15399:** add email/sms confirmation modal and change feedback step ([#1576](https://github.com/pagopa/pn-frontend/issues/1576)) ([cc4e60e](https://github.com/pagopa/pn-frontend/commit/cc4e60e20c4ad1c0a0d64d8c750302077c29aebf))
* **PN-15403:** remove DATAPRIVACY_SERCQ  ([#1587](https://github.com/pagopa/pn-frontend/issues/1587)) ([4892cce](https://github.com/pagopa/pn-frontend/commit/4892cce13671b00794868488894212c9e92c0e75))





# [2.17.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.16.1...v2.17.0-RC.0) (2025-07-09)


### Bug Fixes

* **PN-15052:** resolve bug not updating content after switching lang on PrivacyPolicy and ToS pages (PA, PF, PG) ([#1564](https://github.com/pagopa/pn-frontend/issues/1564)) ([2f4a494](https://github.com/pagopa/pn-frontend/commit/2f4a4942bcf8d7c6a95b7ad8731b236c05148ca2))
* **pn-15077:** fix existing tests and add new tests for sending errors to Zendesk ([#1561](https://github.com/pagopa/pn-frontend/issues/1561)) ([e4db5c1](https://github.com/pagopa/pn-frontend/commit/e4db5c10096504df65e3d8434f6e5217ddb71797))
* **pn-15077:** fix toast layout ([#1562](https://github.com/pagopa/pn-frontend/issues/1562)) ([b292473](https://github.com/pagopa/pn-frontend/commit/b292473b992377e834f02dd85163174065f343c8))
* **pn-15077:** fixed pn-commons tests ([#1581](https://github.com/pagopa/pn-frontend/issues/1581)) ([30f3cfa](https://github.com/pagopa/pn-frontend/commit/30f3cfae9f256475d77cb14052094f1f1d4bf6df))
* **PN-15509:** add TPP available type in courtesy message ([#1583](https://github.com/pagopa/pn-frontend/issues/1583)) ([61fef6a](https://github.com/pagopa/pn-frontend/commit/61fef6a082e31b35e1f3805742c3f260c84b00bf))





## [2.16.1](https://github.com/pagopa/pn-frontend/compare/v2.16.1-RC.1...v2.16.1) (2025-06-27)

**Note:** Version bump only for package @pagopa-pn/pn-commons





## [2.16.1-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.16.0...v2.16.1-RC.0) (2025-06-26)


### Bug Fixes

* **pn-14941:** restored disclaimer on digital domicile ([#1566](https://github.com/pagopa/pn-frontend/issues/1566)) ([1612094](https://github.com/pagopa/pn-frontend/commit/161209414dd064df5a761234e7aca7337b70d23e))





# [2.16.0](https://github.com/pagopa/pn-frontend/compare/v2.16.0-RC.1...v2.16.0) (2025-06-12)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.16.0-RC.1](https://github.com/pagopa/pn-frontend/compare/v2.15.1...v2.16.0-RC.1) (2025-06-06)



# [2.16.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.15.0...v2.16.0-RC.0) (2025-05-27)


### Bug Fixes

* change wrong centered layout for timeline attachments ([bc4486e](https://github.com/pagopa/pn-frontend/commit/bc4486e1ce920c41f229afb8ac8be126e7ba829e))


### Features

* add new optional traceId param into support requests (draft) ([4a446a7](https://github.com/pagopa/pn-frontend/commit/4a446a732866e5e3701704e0be03c27c0b93e52c))
* add showTechnicalData attribute to AppError class to differentiate errors for which tech data needs to be shown ([12e034f](https://github.com/pagopa/pn-frontend/commit/12e034f6b95ae1706fbb50ea71ed42479ddfa36a))
* add support utility to pn-commons ([2f8b34d](https://github.com/pagopa/pn-frontend/commit/2f8b34de7d3b212773b018275bad7615028f49f9))
* change AppError to support non auto-closing error messages (draft) ([78d5530](https://github.com/pagopa/pn-frontend/commit/78d5530514f2f322c224c3529b58298fea7f4cad))
* **pn-14233:** vas physical address lookup ([#1526](https://github.com/pagopa/pn-frontend/issues/1526)) ([20a651c](https://github.com/pagopa/pn-frontend/commit/20a651c8a7461524a322108eb95ccd2aaf06bd42))
* **PN-14823:** update link to downtime example link and update regex for htmlurl ([eb93ef6](https://github.com/pagopa/pn-frontend/commit/eb93ef6119a5e44475a0f17da358d5f839d7dc8b))





# [2.16.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.15.0...v2.16.0-RC.0) (2025-05-27)


### Bug Fixes

* change wrong centered layout for timeline attachments ([bc4486e](https://github.com/pagopa/pn-frontend/commit/bc4486e1ce920c41f229afb8ac8be126e7ba829e))


### Features

* add new optional traceId param into support requests (draft) ([4a446a7](https://github.com/pagopa/pn-frontend/commit/4a446a732866e5e3701704e0be03c27c0b93e52c))
* add showTechnicalData attribute to AppError class to differentiate errors for which tech data needs to be shown ([12e034f](https://github.com/pagopa/pn-frontend/commit/12e034f6b95ae1706fbb50ea71ed42479ddfa36a))
* add support utility to pn-commons ([2f8b34d](https://github.com/pagopa/pn-frontend/commit/2f8b34de7d3b212773b018275bad7615028f49f9))
* change AppError to support non auto-closing error messages (draft) ([78d5530](https://github.com/pagopa/pn-frontend/commit/78d5530514f2f322c224c3529b58298fea7f4cad))
* **pn-14233:** vas physical address lookup ([#1526](https://github.com/pagopa/pn-frontend/issues/1526)) ([20a651c](https://github.com/pagopa/pn-frontend/commit/20a651c8a7461524a322108eb95ccd2aaf06bd42))
* **PN-14823:** update link to downtime example link and update regex for htmlurl ([eb93ef6](https://github.com/pagopa/pn-frontend/commit/eb93ef6119a5e44475a0f17da358d5f839d7dc8b))

## [2.15.1](https://github.com/pagopa/pn-frontend/compare/v2.15.1-RC.0...v2.15.1) (2025-06-04)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.15.0](https://github.com/pagopa/pn-frontend/compare/v2.15.0-RC.2...v2.15.0) (2025-05-12)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.15.0-RC.2](https://github.com/pagopa/pn-frontend/compare/v2.15.0-RC.1...v2.15.0-RC.2) (2025-05-06)


### Bug Fixes

* **PN-14852:** restore label included-costs ([#1543](https://github.com/pagopa/pn-frontend/issues/1543)) ([ffccbee](https://github.com/pagopa/pn-frontend/commit/ffccbee87735077318c0781b4c5c174e734d18dd))





# [2.15.0-RC.1](https://github.com/pagopa/pn-frontend/compare/v2.15.0-RC.0...v2.15.0-RC.1) (2025-04-28)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.15.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.14.0...v2.15.0-RC.0) (2025-04-24)


### Bug Fixes

* **PN-11782:** Fix loading overlay a11y  ([#1496](https://github.com/pagopa/pn-frontend/issues/1496)) ([e3a89af](https://github.com/pagopa/pn-frontend/commit/e3a89afef372c48245acb08a8d9d7523274d179b))
* **PN-14346, PN-14348:** prevent set PEC address same as default one as special contact and show IO successfully added toast ([#1519](https://github.com/pagopa/pn-frontend/issues/1519)) ([112959b](https://github.com/pagopa/pn-frontend/commit/112959b2d4378f0649494669fc0f6adf2cf22fb3))


### Features

* **PN-11783:** rework UI of 404 page ([#1513](https://github.com/pagopa/pn-frontend/issues/1513)) ([806bc0f](https://github.com/pagopa/pn-frontend/commit/806bc0f1828f89333225a42fd4990b754cc6c170))
* **PN-14399:** update copy for payment items ([#1520](https://github.com/pagopa/pn-frontend/issues/1520)) ([ed02337](https://github.com/pagopa/pn-frontend/commit/ed02337bac510528a651ed27a2f29f6346b7fec0))





# [2.14.0](https://github.com/pagopa/pn-frontend/compare/v2.14.0-RC.1...v2.14.0) (2025-04-10)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.14.0-RC.1](https://github.com/pagopa/pn-frontend/compare/v2.14.0-RC.0...v2.14.0-RC.1) (2025-04-08)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.14.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.13.0...v2.14.0-RC.0) (2025-04-07)


### Bug Fixes

* **PN-14201:** copy of analog failure delivery in timeline when recipient is unreachable ([#1511](https://github.com/pagopa/pn-frontend/issues/1511)) ([89cf083](https://github.com/pagopa/pn-frontend/commit/89cf083f68b0ebea1a84debb271e3db62a21d09f))


### Features

* **PN-14412:** add organization logo to header on PG ([#1521](https://github.com/pagopa/pn-frontend/issues/1521)) ([66399fa](https://github.com/pagopa/pn-frontend/commit/66399fab43519e941b6f04ce1d07bab7eb2d4c18))





# [2.13.0](https://github.com/pagopa/pn-frontend/compare/v2.13.0-RC.2...v2.13.0) (2025-03-14)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.13.0-RC.2](https://github.com/pagopa/pn-frontend/compare/v2.13.0-RC.1...v2.13.0-RC.2) (2025-03-11)


### Bug Fixes

* **pn-14143:** set maximum 2 decimal to paFee ([#1500](https://github.com/pagopa/pn-frontend/issues/1500)) ([f663bf2](https://github.com/pagopa/pn-frontend/commit/f663bf210f3f80932f5a757cb5ae170f15aaaf43))


### Features

* **PN-13894:** add new Mixpanel strategy for UX event with psp property ([#1493](https://github.com/pagopa/pn-frontend/issues/1493)) ([a3e777d](https://github.com/pagopa/pn-frontend/commit/a3e777de802bf40d4e6187bc07a926dfae079ddd))






# [2.13.0-RC.1](https://github.com/pagopa/pn-frontend/compare/v2.13.0-RC.0...v2.13.0-RC.1) (2025-03-03)


### Bug Fixes

* **PN-13257:** add description to button in notifications table ([#1491](https://github.com/pagopa/pn-frontend/issues/1491)) ([5988932](https://github.com/pagopa/pn-frontend/commit/5988932b3ac7c6dbe0f036f43907e448f4c02578))





# [2.13.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.12.0...v2.13.0-RC.0) (2025-02-28)


### Bug Fixes

* **pn-13250:** OTP modal accessibility ([#1467](https://github.com/pagopa/pn-frontend/issues/1467)) ([0d0f8ae](https://github.com/pagopa/pn-frontend/commit/0d0f8ae2d8a5eaacf342cc5a594c0203de46f179))
* **pn-13257:** tables accessibility ([#1462](https://github.com/pagopa/pn-frontend/issues/1462)) ([81a7208](https://github.com/pagopa/pn-frontend/commit/81a72085f576681e9e2ade91c056fd5d666ff4db))
* **PN-13485:** Fix a11y for filter of notification and delegation ([#1434](https://github.com/pagopa/pn-frontend/issues/1434)) ([0b89e7c](https://github.com/pagopa/pn-frontend/commit/0b89e7c778a2aa020ea22011b9eef61172f4df82))
* **pn-13588:** Show error when a pyament is not selected and focus on input when edit is clicked ([#1474](https://github.com/pagopa/pn-frontend/issues/1474)) ([6b139b3](https://github.com/pagopa/pn-frontend/commit/6b139b35b417a15eaf30047eaa87367bec2e249e))
* **pn-13701:** Added aria-label to loading dialog ([#1483](https://github.com/pagopa/pn-frontend/issues/1483)) ([c6b5afb](https://github.com/pagopa/pn-frontend/commit/c6b5afb423937835319fe5bcc3d6c6df94dade61))


### Features

* **pn-13436:** Rework LegalContacts component ([#1433](https://github.com/pagopa/pn-frontend/issues/1433)) ([74fe3d3](https://github.com/pagopa/pn-frontend/commit/74fe3d34f52ae599eb140b5f9ccfde730e0e1662))
* **PN-13439:** show informative dialog on courtesy contact activation ([#1422](https://github.com/pagopa/pn-frontend/issues/1422)) ([6d741b0](https://github.com/pagopa/pn-frontend/commit/6d741b0d5ee64686edf03b64114a5a023a5f7cb5))
* **pn-13447:** Add EmailSmsContactWizard component ([#1469](https://github.com/pagopa/pn-frontend/issues/1469)) ([7d4593f](https://github.com/pagopa/pn-frontend/commit/7d4593fadd9272f73996b29b86704967bd00181c))
* **pn-13450:** Digital Domicile Management ([#1446](https://github.com/pagopa/pn-frontend/issues/1446)) ([7721d93](https://github.com/pagopa/pn-frontend/commit/7721d9383d00e54d06b87a3b52af6f489a471674))
* **pn-13452:** Special Contacts Rework ([#1463](https://github.com/pagopa/pn-frontend/issues/1463)) ([7c3a4c8](https://github.com/pagopa/pn-frontend/commit/7c3a4c814906fbb4e934745be0a540fb07258cc8))
* **pn-13849:** view notification from retrieval Id ([#1466](https://github.com/pagopa/pn-frontend/issues/1466)) ([c2bde20](https://github.com/pagopa/pn-frontend/commit/c2bde205b23a0ee423cf3a339060e7ca09e2cd7d))
* **pn-13915:** show custom payment button when user comes from TPP app ([#1468](https://github.com/pagopa/pn-frontend/issues/1468)) ([33ea7b6](https://github.com/pagopa/pn-frontend/commit/33ea7b6dbcdd076d5cdd7fdd2219700acb1107e4))
* **PN-14000) (PN-14001:** Debt position detail - manual notification creation([#1481](https://github.com/pagopa/pn-frontend/issues/1481)) ([9a44a40](https://github.com/pagopa/pn-frontend/commit/9a44a40dbe3d94f40af96d871e911d69cf050517))





# [2.12.0](https://github.com/pagopa/pn-frontend/compare/v2.12.0-RC.1...v2.12.0) (2025-02-18)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.12.0-RC.1](https://github.com/pagopa/pn-frontend/compare/v2.12.0-RC.0...v2.12.0-RC.1) (2025-02-05)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.12.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.11.1...v2.12.0-RC.0) (2025-02-04)


### Bug Fixes

* **pn-13210:** manage accessibility when closing modal ([#1451](https://github.com/pagopa/pn-frontend/issues/1451)) ([2b4981b](https://github.com/pagopa/pn-frontend/commit/2b4981bddc8f6651ac47bb2cf371f63e33962959))
* **pn-13213:** aria label for payments and statistics checkboxes ([#1450](https://github.com/pagopa/pn-frontend/issues/1450)) ([0d4d250](https://github.com/pagopa/pn-frontend/commit/0d4d25007aa3c2012c6bd3cba235cc32e8d65be1))
* **pn-13214:** inactivity handler accessibility ([#1454](https://github.com/pagopa/pn-frontend/issues/1454)) ([7af07bd](https://github.com/pagopa/pn-frontend/commit/7af07bdc5861815ae484e0856d17f80ec3ac6096))
* **pn-13591:** Handle Calendar for a11y ([#1448](https://github.com/pagopa/pn-frontend/issues/1448)) ([7be12df](https://github.com/pagopa/pn-frontend/commit/7be12dfb572f2eb50e3f857d78174410b1a181ac))
* **pn-13596:** screen reader doesn't read notification status tooltip on mobile ([#1439](https://github.com/pagopa/pn-frontend/issues/1439)) ([b28f472](https://github.com/pagopa/pn-frontend/commit/b28f47258e5bd3cf4d9a2a3c95b86bfb42114ce8))
* **pn-13598:** accessibility for the delegation tag group ([#1452](https://github.com/pagopa/pn-frontend/issues/1452)) ([a8626a2](https://github.com/pagopa/pn-frontend/commit/a8626a27ca23f9de030bc0b51d825d685bcee737))


### Features

* **pn-13215:** Screen reader doesn't read all the attachments in timeline ([#1442](https://github.com/pagopa/pn-frontend/issues/1442)) ([877bf49](https://github.com/pagopa/pn-frontend/commit/877bf49c486485f9e0ce6b04b6423a78824180e8))





## [2.11.1](https://github.com/pagopa/pn-frontend/compare/v2.11.0...v2.11.1) (2025-01-31)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.11.0](https://github.com/pagopa/pn-frontend/compare/v2.11.0-RC.2...v2.11.0) (2025-01-20)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.11.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.10.0...v2.11.0-RC.0) (2025-01-10)


### Bug Fixes

* **pn-12727:** Fix of render a long title of notification ([#1408](https://github.com/pagopa/pn-frontend/issues/1408)) ([696ad4c](https://github.com/pagopa/pn-frontend/commit/696ad4c6f555e55711c4f50f50d1a47d0984b840))
* **pn-13212:** chip stato notifica/pagamenti ([#1419](https://github.com/pagopa/pn-frontend/issues/1419)) ([015c83f](https://github.com/pagopa/pn-frontend/commit/015c83f76f6460acd847a3a4e5526145ee42c536))
* **pn-13269:** Translate AAR label in the notification detail page ([#1420](https://github.com/pagopa/pn-frontend/issues/1420)) ([05ee4f0](https://github.com/pagopa/pn-frontend/commit/05ee4f0cfdeb71779038d04ba83eb13569dbf029))
* **pn-9848:** Get TraceId from header ([#1176](https://github.com/pagopa/pn-frontend/issues/1176)) ([2e613a7](https://github.com/pagopa/pn-frontend/commit/2e613a722a0e667813a20eac1b12fc6936fa1322))


### Features

* **pn-13347:** add new status return to sender to timeline ([#1416](https://github.com/pagopa/pn-frontend/issues/1416)) ([82b17fa](https://github.com/pagopa/pn-frontend/commit/82b17faa6eeef406f9e75033246fd5f5f2a9dbda))
* **pn-13499:** improve configuration ([#1429](https://github.com/pagopa/pn-frontend/issues/1429)) ([e0956fb](https://github.com/pagopa/pn-frontend/commit/e0956fb6afcce8fd7fcd954105be74ab03e8b140))





# [2.10.0](https://github.com/pagopa/pn-frontend/compare/v2.10.0-RC.0...v2.10.0) (2025-01-07)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.10.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.9.0...v2.10.0-RC.0) (2024-11-29)


### Bug Fixes

* **pn-11648:** Close Drawer when clicking on side menu voice ([#1410](https://github.com/pagopa/pn-frontend/issues/1410)) ([e38420c](https://github.com/pagopa/pn-frontend/commit/e38420cef045e8dd08a35773731efaadba12f97b))
* **pn-12735:** set overflow-wrap property on CodeModal title to grant very long pec/mail addresses are shown ([#1407](https://github.com/pagopa/pn-frontend/issues/1407)) ([8137f7c](https://github.com/pagopa/pn-frontend/commit/8137f7c3b29b6b2e386a5f6aa07a44a69c60d3a1))






# [2.9.0](https://github.com/pagopa/pn-frontend/compare/v2.9.0-RC.2...v2.9.0) (2024-11-18)

**Note:** Version bump only for package @pagopa-pn/pn-commons





# [2.9.0-RC.2](https://github.com/pagopa/pn-frontend/compare/v2.9.0-RC.1...v2.9.0-RC.2) (2024-11-13)


### Bug Fixes

* **pn-13256:** fix documents form validation when fill the name before uploading the document ([#1405](https://github.com/pagopa/pn-frontend/issues/1405)) ([dcad6b6](https://github.com/pagopa/pn-frontend/commit/dcad6b6f01e3fc227e5079c5d1815e7fccbc172e))





# [2.9.0-RC.1](https://github.com/pagopa/pn-frontend/compare/v2.9.0-RC.0...v2.9.0-RC.1) (2024-11-12)


### Features

* **pn-12896:** added drawer to set lang preference ([#1378](https://github.com/pagopa/pn-frontend/issues/1378)) ([2c2870e](https://github.com/pagopa/pn-frontend/commit/2c2870ec4b6b378a23989c4c0e030aec0a073ebb))
* **pn-13039:** refactor 2nd step "recipient" in notification creation ([#1387](https://github.com/pagopa/pn-frontend/issues/1387)) ([f5e7604](https://github.com/pagopa/pn-frontend/commit/f5e7604030a1e57b121f60188cb7b64a6e614fbf))
* **pn-13040:** refactor 3rd step "attachments" in notification creation ([#1392](https://github.com/pagopa/pn-frontend/issues/1392)) ([9ae9cc9](https://github.com/pagopa/pn-frontend/commit/9ae9cc99cdea61f976a4a0170b0e162f254619f2))



## [2.8.2](https://github.com/pagopa/pn-frontend/compare/v2.8.2-RC.1...v2.8.2) (2024-11-07)



## [2.8.2-RC.1](https://github.com/pagopa/pn-frontend/compare/v2.8.2-RC.0...v2.8.2-RC.1) (2024-11-04)



## [2.8.2-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.8.1...v2.8.2-RC.0) (2024-11-04)


### Bug Fixes

* **PN-13161:** add cache-control policies when fetching config.json ([d7718cb](https://github.com/pagopa/pn-frontend/commit/d7718cb030695539e892149846b11c2c59fa33b3))


### Features

* **PN-11636:** handle multi-language on PA ([7e94525](https://github.com/pagopa/pn-frontend/commit/7e945250434abb0614a2f00d4049305b0a2cfbd2))
* **PN-12889:** custom language detector in PF/PG/PA ([#1353](https://github.com/pagopa/pn-frontend/issues/1353)) ([1d65783](https://github.com/pagopa/pn-frontend/commit/1d6578364fdfbda063bacfa330fbfa87ed0ae476))





# [2.9.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.8.1...v2.9.0-RC.0) (2024-11-07)

### Features

- **pn-13032:** update commitId and migrate to new getNotificationDocument ([#1383](https://github.com/pagopa/pn-frontend/issues/1383)) ([#1393](https://github.com/pagopa/pn-frontend/issues/1393)) ([bef2483](https://github.com/pagopa/pn-frontend/commit/bef24836df0ea4a249272c81def7c448c4b3bf13)), closes [#1390](https://github.com/pagopa/pn-frontend/issues/1390)

## [2.8.2](https://github.com/pagopa/pn-frontend/compare/v2.8.2-RC.1...v2.8.2) (2024-11-07)

**Note:** Version bump only for package @pagopa-pn/pn-commons

## [2.8.2-RC.1](https://github.com/pagopa/pn-frontend/compare/v2.8.2-RC.0...v2.8.2-RC.1) (2024-11-04)

**Note:** Version bump only for package @pagopa-pn/pn-commons

## [2.8.2-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.8.0...v2.8.2-RC.0) (2024-11-04)

### Bug Fixes

- **PN-12757:** correct copy when timeline status is analog failure workflow ([#1351](https://github.com/pagopa/pn-frontend/issues/1351)) ([43e7b6e](https://github.com/pagopa/pn-frontend/commit/43e7b6ed5064d7ebaad51fbeba3b326342abad1c))

### Features

- **pn-12878:** New copy for analog flow ([#1359](https://github.com/pagopa/pn-frontend/issues/1359)) ([7fc60b1](https://github.com/pagopa/pn-frontend/commit/7fc60b1759762a9771a39cda6339985a041edcb0))

## [2.8.1](https://github.com/pagopa/pn-frontend/compare/v2.8.1-RC.1...v2.8.1) (2024-10-30)

## [2.7.1](https://github.com/pagopa/pn-frontend/compare/v2.8.0-RC.0...v2.7.1) (2024-10-14)

# [2.8.0](https://github.com/pagopa/pn-frontend/compare/v2.8.0-RC.3...v2.8.0) (2024-10-16)

## [2.7.1](https://github.com/pagopa/pn-frontend/compare/v2.7.0...v2.7.1) (2024-10-14)

**Note:** Version bump only for package @pagopa-pn/pn-commons

# [2.8.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.7.0...v2.8.0-RC.0) (2024-10-08)

### Bug Fixes

- **pn-12539:** localized sercq send event in timeline ([#1328](https://github.com/pagopa/pn-frontend/issues/1328)) ([10bb57f](https://github.com/pagopa/pn-frontend/commit/10bb57fad8d4dfcef005547484b553bca13792c4))
- **pn-12740:** update accessibility link with last version ([#1329](https://github.com/pagopa/pn-frontend/issues/1329)) ([e9c7a1e](https://github.com/pagopa/pn-frontend/commit/e9c7a1e01fa3e2d4390e2b4ef4249f8e1fd58d08))

### Features

- **pn-12392:** bff integration ([#1317](https://github.com/pagopa/pn-frontend/issues/1317)) ([4af8310](https://github.com/pagopa/pn-frontend/commit/4af8310b0d1191a94fe7527d65b53931c3a8abb0))
- **pn-12394:** reworked layout of contacts page ([#1301](https://github.com/pagopa/pn-frontend/issues/1301)) ([b300f49](https://github.com/pagopa/pn-frontend/commit/b300f499d2e2d12b5e6a5c304491a787df214c58))
- **pn-12438:** Rework section "Altri recapiti" for Digital Domicile feature ([#1305](https://github.com/pagopa/pn-frontend/issues/1305)) ([adc18db](https://github.com/pagopa/pn-frontend/commit/adc18dbf44346eff1443a570ad3d963b466e938e))
- **pn-12438:** Rework special contacts section ([#1313](https://github.com/pagopa/pn-frontend/issues/1313)) ([57d3ec8](https://github.com/pagopa/pn-frontend/commit/57d3ec8503c24a3bf1e9b0416402b7dc52278e37))
- **pn-12540:** Digital domicile mixpanel events ([#1321](https://github.com/pagopa/pn-frontend/issues/1321)) ([c0fbba7](https://github.com/pagopa/pn-frontend/commit/c0fbba7cd729698980d474a853e5173cc544500b))
- **pn-12661:** reworked layout ([#1318](https://github.com/pagopa/pn-frontend/issues/1318)) ([6a794a6](https://github.com/pagopa/pn-frontend/commit/6a794a6c7d9af6be7b9d8f6a6f47cbe97c6455eb))
- **PN-12808:** update copy for digital domicile feature ([#1333](https://github.com/pagopa/pn-frontend/issues/1333)) ([9178a63](https://github.com/pagopa/pn-frontend/commit/9178a632dbf425d026878a08392d10f282eee2b9))

# [2.7.0](https://github.com/pagopa/pn-frontend/compare/v2.7.0-RC.1...v2.7.0) (2024-09-18)

**Note:** Version bump only for package @pagopa-pn/pn-commons

# [2.7.0-RC.1](https://github.com/pagopa/pn-frontend/compare/v2.7.0-RC.0...v2.7.0-RC.1) (2024-09-10)

**Note:** Version bump only for package @pagopa-pn/pn-commons

# [2.7.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.6.1...v2.7.0-RC.0) (2024-09-09)

### Bug Fixes

- **pn-11700:** fixed horizontal scroll when title of F24 is too much long ([#1311](https://github.com/pagopa/pn-frontend/issues/1311)) ([e9a5135](https://github.com/pagopa/pn-frontend/commit/e9a51352cf85dddafffd509d8b0c335ec5d75c9b))
- **pn-11701:** use mobile version of date picker on small screens ([#1308](https://github.com/pagopa/pn-frontend/issues/1308)) ([fa65f36](https://github.com/pagopa/pn-frontend/commit/fa65f368921949973c2ba470496a9bead2202b72))
- **pn-12098:** app status chips color ([#1283](https://github.com/pagopa/pn-frontend/issues/1283)) ([9db4018](https://github.com/pagopa/pn-frontend/commit/9db4018e6800a21afa0b3006bb084449a1cf119c))

### Features

- **pn-11371:** Remove useless aria-label and tabIndex attributes ([#1286](https://github.com/pagopa/pn-frontend/issues/1286)) ([22f8683](https://github.com/pagopa/pn-frontend/commit/22f868373e9b57e9512837bbac29a583ca9788b5))
- **pn-11898:** DigitalContactElem component refactor ([#1290](https://github.com/pagopa/pn-frontend/issues/1290)) ([ca61889](https://github.com/pagopa/pn-frontend/commit/ca6188964060fe74569e2ad9226b5daaaaac4300))
- **pn-11969:** Remove context from courtesy contacts ([#1294](https://github.com/pagopa/pn-frontend/issues/1294)) ([fda5e6f](https://github.com/pagopa/pn-frontend/commit/fda5e6f9628bc37f1dd8d4cacb38664516c32605))

## [2.6.1](https://github.com/pagopa/pn-frontend/compare/v2.6.0...v2.6.1) (2024-07-30)

**Note:** Version bump only for package @pagopa-pn/pn-commons

# [2.6.0](https://github.com/pagopa/pn-frontend/compare/v2.6.0-RC.1...v2.6.0) (2024-07-22)

**Note:** Version bump only for package @pagopa-pn/pn-commons

# [2.6.0-RC.1](https://github.com/pagopa/pn-frontend/compare/v2.6.0-RC.0...v2.6.0-RC.1) (2024-07-18)

### Bug Fixes

- **pn-12118:** Removed meta characters escaping ([#1279](https://github.com/pagopa/pn-frontend/issues/1279)) ([994a8cf](https://github.com/pagopa/pn-frontend/commit/994a8cfa866e0b399d6b11e79bef2e58e80347b2))

# [2.6.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.5.1...v2.6.0-RC.0) (2024-07-15)

### Bug Fixes

- **pn-10628:** SmartFilter component - close modal on submit button ([#1250](https://github.com/pagopa/pn-frontend/issues/1250)) ([e768063](https://github.com/pagopa/pn-frontend/commit/e768063211175d4844a6f4bc7a506e9ab2b458d0))
- **PN-11250:** fixed aar link for PG users ([#1224](https://github.com/pagopa/pn-frontend/issues/1224)) ([ba3d75a](https://github.com/pagopa/pn-frontend/commit/ba3d75a379bf2254cd10dd8edc87e4ee7c72d1d3))
- **pn-11331:** reworked login and access denied page to simplify html structure ([#1252](https://github.com/pagopa/pn-frontend/issues/1252)) ([ec27b89](https://github.com/pagopa/pn-frontend/commit/ec27b899e33ff1a43235e16b890952bd00be5196))
- **pn-11618:** Added min and max width to DelegationsElements for pf and pg ([#1264](https://github.com/pagopa/pn-frontend/issues/1264)) ([3461f8e](https://github.com/pagopa/pn-frontend/commit/3461f8eb3b1539988de02c3e5c672e9e196350bc))

### Features

- **pn-11563:** Add 'download jpeg' button to sender dashboard ([#1259](https://github.com/pagopa/pn-frontend/issues/1259)) ([89b0508](https://github.com/pagopa/pn-frontend/commit/89b05080935f9019c3c476e0ab40a1d8aa882b24))
- **pn-11747:** Handle multi language on PF ([#1274](https://github.com/pagopa/pn-frontend/issues/1274)) ([3ae5b39](https://github.com/pagopa/pn-frontend/commit/3ae5b39f6202091225cda8ddf742ea097cf83a13))

## [2.5.1](https://github.com/pagopa/pn-frontend/compare/v2.5.0...v2.5.1) (2024-06-26)

**Note:** Version bump only for package @pagopa-pn/pn-commons

# [2.5.0](https://github.com/pagopa/pn-frontend/compare/v2.5.0-RC.2...v2.5.0) (2024-06-14)

**Note:** Version bump only for package @pagopa-pn/pn-commons

# [2.5.0-RC.1](https://github.com/pagopa/pn-frontend/compare/v2.5.0-RC.0...v2.5.0-RC.1) (2024-06-05)

### Bug Fixes

- **PN-11334:** make closeIcon as button in drawer ([#1225](https://github.com/pagopa/pn-frontend/issues/1225)) ([3a2dded](https://github.com/pagopa/pn-frontend/commit/3a2dded902c69997bc5ce1aa310979cd1f757ffd))

### Features

- **PN-10910:** Integrate and test Sender Dashboard api ([#1223](https://github.com/pagopa/pn-frontend/issues/1223)) ([0b6f8b8](https://github.com/pagopa/pn-frontend/commit/0b6f8b8315acd5bb513207e33d0ccbe5fe5e9e4e))

# [2.5.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.4.2...v2.5.0-RC.0) (2024-05-30)

### Bug Fixes

- **pn-10641:** contacts - show error message when user insert a wrong code twice ([#1219](https://github.com/pagopa/pn-frontend/issues/1219)) ([2338969](https://github.com/pagopa/pn-frontend/commit/2338969d0d8a751032b1d44a323149eb5e606381))
- **pn-11219:** fixed `disservice_status` property on SEND_NOTIFICATION_DETAIL event ([ff2c706](https://github.com/pagopa/pn-frontend/commit/ff2c706d4df0978751f01e985a6864ebbf123717))

### Features

- **pn-10287:** Models autogeneration ([#1163](https://github.com/pagopa/pn-frontend/issues/1163)) ([b8f951e](https://github.com/pagopa/pn-frontend/commit/b8f951e1b6c838ef760c0ff21112fae72ac37b20))
- **pn-10579:** migrate tos and privacy api to bff ones ([#1192](https://github.com/pagopa/pn-frontend/issues/1192)) ([6ca28cc](https://github.com/pagopa/pn-frontend/commit/6ca28cc1c06cd222307ce056dde3e1a57085c00d))
- **pn-10738:** Downtime logs api bff integration ([#1196](https://github.com/pagopa/pn-frontend/issues/1196)) ([1602529](https://github.com/pagopa/pn-frontend/commit/16025293ac107a8df9948b606f7429ad89a7b5c5))
- **PN-10855:** Sender Dashboard components - aggregate and andamental charts ([#1214](https://github.com/pagopa/pn-frontend/issues/1214)) ([8900b8b](https://github.com/pagopa/pn-frontend/commit/8900b8bb9b80c3e4e4f66b8257403f16f6a8317a))
- **PN-10858:** Sender Dashboard Components 2/2 ([#1222](https://github.com/pagopa/pn-frontend/issues/1222)) ([f002364](https://github.com/pagopa/pn-frontend/commit/f0023640cfdf0bca360d9b01282a9deccc89f9cf))
- **pn-10889:** Download notification documents bff api ([#1199](https://github.com/pagopa/pn-frontend/issues/1199)) ([0586a3b](https://github.com/pagopa/pn-frontend/commit/0586a3b04be1401b9d1a3ed11051a1e3258c489c))
- **pn-10936:** payments api migration ([#1204](https://github.com/pagopa/pn-frontend/issues/1204)) ([0d27d4f](https://github.com/pagopa/pn-frontend/commit/0d27d4fcabe5f7b499ba1fa7ace647c009edf28a))
- **pn-10953:** Mandate api migration ([#1209](https://github.com/pagopa/pn-frontend/issues/1209)) ([c85c72f](https://github.com/pagopa/pn-frontend/commit/c85c72f05e54ccf8bbdf6adf94f12dc9bc3cdebf))
- **pn-9831:** migration to bff api for notification detail ([#1153](https://github.com/pagopa/pn-frontend/issues/1153)) ([b3936dc](https://github.com/pagopa/pn-frontend/commit/b3936dcaccdb3cb9b134d21303559d0dd13be166))

## [2.4.2](https://github.com/pagopa/pn-frontend/compare/v2.4.2-RC.3...v2.4.2) (2024-05-02)

**Note:** Version bump only for package @pagopa-pn/pn-commons

## [2.4.2-RC.3](https://github.com/pagopa/pn-frontend/compare/v2.4.2-RC.2...v2.4.2-RC.3) (2024-04-29)

**Note:** Version bump only for package @pagopa-pn/pn-commons

## [2.4.1](https://github.com/pagopa/pn-frontend/compare/v2.4.1-RC.1...v2.4.1) (2024-04-09)

**Note:** Version bump only for package @pagopa-pn/pn-commons

# [2.4.0](https://github.com/pagopa/pn-frontend/compare/v2.4.0-RC.0...v2.4.0) (2024-03-07)

**Note:** Version bump only for package @pagopa-pn/pn-commons

# [2.4.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.3.2...v2.4.0-RC.0) (2024-02-27)

### Features

- **PN-9684:** implemented alert in notificationDetail for alternative-RADD ([#1134](https://github.com/pagopa/pn-frontend/issues/1134)) ([bfc1d4a](https://github.com/pagopa/pn-frontend/commit/bfc1d4ad8d085d5691853fb54d1dad6049ca5f92))

### Reverts

- Revert "Release/v2.3.2" (#1143) ([7cfe17e](https://github.com/pagopa/pn-frontend/commit/7cfe17e1dffd43d0ffc7c0081dbdd538e0691fb6)), closes [#1143](https://github.com/pagopa/pn-frontend/issues/1143)

## [2.3.2](https://github.com/pagopa/pn-frontend/compare/v2.3.1...v2.3.2) (2024-02-20)

**Note:** Version bump only for package @pagopa-pn/pn-commons

## [2.3.1](https://github.com/pagopa/pn-frontend/compare/v2.3.1-RC.1...v2.3.1) (2024-02-19)

**Note:** Version bump only for package @pagopa-pn/pn-commons

## [2.3.1-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.3.0...v2.3.1-RC.0) (2024-02-14)

### Bug Fixes

- **PN-8916:** logging out user when receiving a 403 ([#1116](https://github.com/pagopa/pn-frontend/issues/1116)) ([afed98a](https://github.com/pagopa/pn-frontend/commit/afed98a569ee446177d8b9214eed099a44c88fac))
- **PN-9412:** fix alert message when AAR not available for PA ([#1123](https://github.com/pagopa/pn-frontend/issues/1123)) ([3200b08](https://github.com/pagopa/pn-frontend/commit/3200b08df59c4139423aa4c8fe8cb285d5183c66))
- **PN-9873:** disabled button for downloading f24 when another f24 is already downloading ([#1128](https://github.com/pagopa/pn-frontend/issues/1128)) ([95fcd5e](https://github.com/pagopa/pn-frontend/commit/95fcd5e1bfe61b25f6fe82dc88dcafc166c1cf88))

### Features

- **pn-9774:** added some new tracking events for user monitoring ([#1129](https://github.com/pagopa/pn-frontend/issues/1129)) ([45704ff](https://github.com/pagopa/pn-frontend/commit/45704fffcc1c1d89a41bf21ecc942defd49dcf57))

# [2.3.0](https://github.com/pagopa/pn-frontend/compare/v2.3.0-RC.2...v2.3.0) (2024-01-25)

**Note:** Version bump only for package @pagopa-pn/pn-commons

# [2.3.0-RC.2](https://github.com/pagopa/pn-frontend/compare/v2.3.0-RC.1...v2.3.0-RC.2) (2024-01-24)

### Bug Fixes

- **pn-9624:** updated vitest config for coverage analysis ([#1115](https://github.com/pagopa/pn-frontend/issues/1115)) ([c940dd9](https://github.com/pagopa/pn-frontend/commit/c940dd9f3be6b78f5c2ef0df0e9628caf05d245a))

# [2.3.0-RC.1](https://github.com/pagopa/pn-frontend/compare/v2.3.0-RC.0...v2.3.0-RC.1) (2024-01-19)

**Note:** Version bump only for package @pagopa-pn/pn-commons

## [2.2.4](https://github.com/pagopa/pn-frontend/compare/v2.2.4-RC.0...v2.2.4) (2024-01-12)

**Note:** Version bump only for package @pagopa-pn/pn-commons

## [2.2.4-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.2.3...v2.2.4-RC.0) (2024-01-03)

**Note:** Version bump only for package @pagopa-pn/pn-commons

## [2.2.3](https://github.com/pagopa/pn-frontend/compare/v2.2.3-RC.0...v2.2.3) (2023-12-14)

**Note:** Version bump only for package @pagopa-pn/pn-commons

## [2.2.3-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.2.2...v2.2.3-RC.0) (2023-12-12)

### Bug Fixes

- **pn-8589:** updated babel library to fix security vulnerability ([#1040](https://github.com/pagopa/pn-frontend/issues/1040)) ([91bbe13](https://github.com/pagopa/pn-frontend/commit/91bbe13cf3ca2a371526e635e29da038f8e7c453))
- **pn-8619:** fixed "from date" and "to date" filters in pa/pf/pg ([#1067](https://github.com/pagopa/pn-frontend/issues/1067)) ([f37bcb0](https://github.com/pagopa/pn-frontend/commit/f37bcb00b120468b0d442e1db51c4536e9da7a79))
- **pn-8850:** Moved documents above payments box and changed title variant ([#1069](https://github.com/pagopa/pn-frontend/issues/1069)) ([3050dff](https://github.com/pagopa/pn-frontend/commit/3050dff56926ef08f5c486303bec314b57abd9a2))
- **PN-8869:** No "download" button for payments having no attachment ([#1079](https://github.com/pagopa/pn-frontend/issues/1079)) ([e5d26fc](https://github.com/pagopa/pn-frontend/commit/e5d26fcb5cadc0fb409b24191c68273e854825ba))
- **PN-8874:** fix aar to make it dowloadable after 120 days ([#1082](https://github.com/pagopa/pn-frontend/issues/1082)) ([d578f50](https://github.com/pagopa/pn-frontend/commit/d578f50b500bfb056b25512f8ec05cd616047bfd))
- **PN-8900:** Removed loaded method from mixpanel ([#1080](https://github.com/pagopa/pn-frontend/issues/1080)) ([a86022f](https://github.com/pagopa/pn-frontend/commit/a86022f0a55b610a724fb236db62eb5d382b6d8e))
- **PN-8901:** Fixed mixpanel events and renaming, and attributes ([#1078](https://github.com/pagopa/pn-frontend/issues/1078)) ([5a42baf](https://github.com/pagopa/pn-frontend/commit/5a42baf356b4b9e7e31949b36507bffe94b8236c))
- **pn-8912:** Removed title when all payments are paid ([#1083](https://github.com/pagopa/pn-frontend/issues/1083)) ([151d8bc](https://github.com/pagopa/pn-frontend/commit/151d8bcdec67bc34cbd45ea70d21acf9b4fc70f5))
- **PN-8984:** Fixed issues with mixPanel events ([#1086](https://github.com/pagopa/pn-frontend/issues/1086)) ([729121a](https://github.com/pagopa/pn-frontend/commit/729121a8abe947d0d2a273dc29da4f611a3292dc))

### Features

- **pn-7341:** payment pagination for pg/pf webapp [#1049](https://github.com/pagopa/pn-frontend/issues/1049) ([0438504](https://github.com/pagopa/pn-frontend/commit/04385044f09ad93f859a87fb0c7143528f5ae1df))
- **pn-7437:** Added new mixpanel events for PF ([#1065](https://github.com/pagopa/pn-frontend/issues/1065)) ([64d79ad](https://github.com/pagopa/pn-frontend/commit/64d79adb10ae715b1f0a16133b83c8fbb473daa5))
- **PN-7437:** added new tracking events for pf ([#1077](https://github.com/pagopa/pn-frontend/issues/1077)) ([b5ff12d](https://github.com/pagopa/pn-frontend/commit/b5ff12d0c8789d0d16ae60c9b23053f3fe853ca3))

### Reverts

- Revert "feat(pn-7437): Added new mixpanel events for PF (#1065)" (#1075) ([559a927](https://github.com/pagopa/pn-frontend/commit/559a92768f69e83f4f23848d6fa0408566604aa8)), closes [#1065](https://github.com/pagopa/pn-frontend/issues/1065) [#1075](https://github.com/pagopa/pn-frontend/issues/1075)

## [2.2.2](https://github.com/pagopa/pn-frontend/compare/v2.2.2-RC.0...v2.2.2) (2023-11-21)

**Note:** Version bump only for package @pagopa-pn/pn-commons

## [2.2.2-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.2.1...v2.2.2-RC.0) (2023-11-21)

### Bug Fixes

- **PN-8835:** subtitle copy when having a single payment ([#1066](https://github.com/pagopa/pn-frontend/issues/1066)) ([b96408d](https://github.com/pagopa/pn-frontend/commit/b96408dd8f3ec5d7a27f8711b3ebbb6e19c4a3c9))

## [2.2.1](https://github.com/pagopa/pn-frontend/compare/v2.1.4...v2.2.1) (2023-11-21)

# [2.2.0](https://github.com/pagopa/pn-frontend/compare/v2.1.2...v2.2.0) (2023-11-16)

# [2.2.0-RC.2](https://github.com/pagopa/pn-frontend/compare/v2.2.0-RC.1...v2.2.0-RC.2) (2023-11-03)

### Bug Fixes

- **pn-8597:** fixed padding of the ConfirmationModal ([#1036](https://github.com/pagopa/pn-frontend/issues/1036)) ([8356e26](https://github.com/pagopa/pn-frontend/commit/8356e265510da26f6fc6466e7c7823b8959f6a01))
- **pn-8608:** AppStatus - today label not translated ([#1035](https://github.com/pagopa/pn-frontend/issues/1035)) ([9da483d](https://github.com/pagopa/pn-frontend/commit/9da483d0e7138744234006efa289f9a072fb989c))
- **pn-8614:** today label localization ([#1037](https://github.com/pagopa/pn-frontend/issues/1037)) ([d62daf8](https://github.com/pagopa/pn-frontend/commit/d62daf8067903b3fc24ecb0c6b8f6d740f588af7))
- **PN-8627:** Added translation support for timeline ([#1047](https://github.com/pagopa/pn-frontend/issues/1047)) ([190c25b](https://github.com/pagopa/pn-frontend/commit/190c25b3854c051283745757bac5e7ddcc4f65dc))
- **PN-8633:** Fixed missing translation for Privacy Policy in footer ([#1045](https://github.com/pagopa/pn-frontend/issues/1045)) ([1d8b8fc](https://github.com/pagopa/pn-frontend/commit/1d8b8fc11a07d11baa1d4612d290397840277c48))
- **PN-8639:** Added translation support for datepicker ([#1046](https://github.com/pagopa/pn-frontend/issues/1046)) ([6912d7e](https://github.com/pagopa/pn-frontend/commit/6912d7e85b2bcad8bd807fbcf7640afc46ee9f3e))

### Features

- **pn-7858:** removed disambiguation page from code ([#1031](https://github.com/pagopa/pn-frontend/issues/1031)) ([68a7a32](https://github.com/pagopa/pn-frontend/commit/68a7a32abf2bacb4d90d8e8b64f9bb28599e119b))
- **pn-8575:** product and party switch refactoring ([#1039](https://github.com/pagopa/pn-frontend/issues/1039)) ([b1b82a7](https://github.com/pagopa/pn-frontend/commit/b1b82a7662398c2aed3e6615751527e4b2aaca94))

# [2.2.0-RC.1](https://github.com/pagopa/pn-frontend/compare/v2.2.0-RC.0...v2.2.0-RC.1) (2023-10-25)

# [2.2.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.1.1...v2.2.0-RC.0) (2023-10-24)

### Bug Fixes

- **PN-8100:** fix links in footer for Società Trasparente and Modello 231 ([#1014](https://github.com/pagopa/pn-frontend/issues/1014)) ([26809e7](https://github.com/pagopa/pn-frontend/commit/26809e7f1a810f5b090a26b8be17060b44a197c1))

### Features

- **pn-4392:** added switch institutions and products to PA ([#1020](https://github.com/pagopa/pn-frontend/issues/1020)) ([4d3f23e](https://github.com/pagopa/pn-frontend/commit/4d3f23ed841238910ab9590f10b4c5153454be84))
- **pn-7317:** Multipagamento, pagamento di notifica annullata ([#1017](https://github.com/pagopa/pn-frontend/issues/1017)) ([d9d2f27](https://github.com/pagopa/pn-frontend/commit/d9d2f27727cb5a6ed10194c8abb848c847b17aa5)), closes [#932](https://github.com/pagopa/pn-frontend/issues/932) [#933](https://github.com/pagopa/pn-frontend/issues/933) [#937](https://github.com/pagopa/pn-frontend/issues/937) [#939](https://github.com/pagopa/pn-frontend/issues/939) [#941](https://github.com/pagopa/pn-frontend/issues/941) [#944](https://github.com/pagopa/pn-frontend/issues/944) [#954](https://github.com/pagopa/pn-frontend/issues/954) [#956](https://github.com/pagopa/pn-frontend/issues/956) [#957](https://github.com/pagopa/pn-frontend/issues/957) [#952](https://github.com/pagopa/pn-frontend/issues/952) [#968](https://github.com/pagopa/pn-frontend/issues/968) [#966](https://github.com/pagopa/pn-frontend/issues/966) [#969](https://github.com/pagopa/pn-frontend/issues/969) [#970](https://github.com/pagopa/pn-frontend/issues/970) [#940](https://github.com/pagopa/pn-frontend/issues/940) [#973](https://github.com/pagopa/pn-frontend/issues/973) [#971](https://github.com/pagopa/pn-frontend/issues/971) [#958](https://github.com/pagopa/pn-frontend/issues/958) [#961](https://github.com/pagopa/pn-frontend/issues/961)
- **pn-8027:** reworked empty state ([#1004](https://github.com/pagopa/pn-frontend/issues/1004)) ([0ca180c](https://github.com/pagopa/pn-frontend/commit/0ca180cad6afbeccb85013f3452884ee14f7424a))
- **pn-8243:** FAQ on multi-payment notification ([#1019](https://github.com/pagopa/pn-frontend/issues/1019)) ([98f12e3](https://github.com/pagopa/pn-frontend/commit/98f12e3d064d5bb70b99d541352ac07344596461))
- **pn-8376:** added senderDenomination concatenation when creating a new notification ([#1028](https://github.com/pagopa/pn-frontend/issues/1028)) ([ad68185](https://github.com/pagopa/pn-frontend/commit/ad68185a42593aeab9cd445e4cd2872ee3e383bb))

## [2.0.2](https://github.com/pagopa/pn-frontend/compare/v2.0.2-RC.0...v2.0.2) (2023-10-02)

## [2.0.2-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.1.0...v2.0.2-RC.0) (2023-10-02)

### Bug Fixes

- **pn-8099:** avoid popup block on ios opening the attachment on the same window ([#1005](https://github.com/pagopa/pn-frontend/issues/1005)) ([73718ba](https://github.com/pagopa/pn-frontend/commit/73718ba9e10825073f6943952ff44f29b7866227))

### Features

- **pn-7487:** Refactored pn-commons tests ([#974](https://github.com/pagopa/pn-frontend/issues/974)) ([9104b3b](https://github.com/pagopa/pn-frontend/commit/9104b3b0640abd7ca2cfc45127973feda7e7a69e))
- **pn-7747:** restructured project folders and files ([#994](https://github.com/pagopa/pn-frontend/issues/994)) ([84019fc](https://github.com/pagopa/pn-frontend/commit/84019fc476b053b72d284a6733cd6a5b581ec48f))

# [2.2.0](https://github.com/pagopa/pn-frontend/compare/v2.2.0-RC.2...v2.2.0) (2023-11-16)

**Note:** Version bump only for package @pagopa-pn/pn-commons

# [2.2.0-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.1.1...v2.2.0-RC.0) (2023-10-24)

### Bug Fixes

- **PN-8100:** fix links in footer for Società Trasparente and Modello 231 ([#1014](https://github.com/pagopa/pn-frontend/issues/1014)) ([26809e7](https://github.com/pagopa/pn-frontend/commit/26809e7f1a810f5b090a26b8be17060b44a197c1))

### Features

- **pn-4392:** added switch institutions and products to PA ([#1020](https://github.com/pagopa/pn-frontend/issues/1020)) ([4d3f23e](https://github.com/pagopa/pn-frontend/commit/4d3f23ed841238910ab9590f10b4c5153454be84))
- **pn-7317:** Multipagamento, pagamento di notifica annullata ([#1017](https://github.com/pagopa/pn-frontend/issues/1017)) ([d9d2f27](https://github.com/pagopa/pn-frontend/commit/d9d2f27727cb5a6ed10194c8abb848c847b17aa5)), closes [#932](https://github.com/pagopa/pn-frontend/issues/932) [#933](https://github.com/pagopa/pn-frontend/issues/933) [#937](https://github.com/pagopa/pn-frontend/issues/937) [#939](https://github.com/pagopa/pn-frontend/issues/939) [#941](https://github.com/pagopa/pn-frontend/issues/941) [#944](https://github.com/pagopa/pn-frontend/issues/944) [#954](https://github.com/pagopa/pn-frontend/issues/954) [#956](https://github.com/pagopa/pn-frontend/issues/956) [#957](https://github.com/pagopa/pn-frontend/issues/957) [#952](https://github.com/pagopa/pn-frontend/issues/952) [#968](https://github.com/pagopa/pn-frontend/issues/968) [#966](https://github.com/pagopa/pn-frontend/issues/966) [#969](https://github.com/pagopa/pn-frontend/issues/969) [#970](https://github.com/pagopa/pn-frontend/issues/970) [#940](https://github.com/pagopa/pn-frontend/issues/940) [#973](https://github.com/pagopa/pn-frontend/issues/973) [#971](https://github.com/pagopa/pn-frontend/issues/971) [#958](https://github.com/pagopa/pn-frontend/issues/958) [#961](https://github.com/pagopa/pn-frontend/issues/961)
- **pn-8027:** reworked empty state ([#1004](https://github.com/pagopa/pn-frontend/issues/1004)) ([0ca180c](https://github.com/pagopa/pn-frontend/commit/0ca180cad6afbeccb85013f3452884ee14f7424a))
- **pn-8243:** FAQ on multi-payment notification ([#1019](https://github.com/pagopa/pn-frontend/issues/1019)) ([98f12e3](https://github.com/pagopa/pn-frontend/commit/98f12e3d064d5bb70b99d541352ac07344596461))
- **pn-8376:** added senderDenomination concatenation when creating a new notification ([#1028](https://github.com/pagopa/pn-frontend/issues/1028)) ([ad68185](https://github.com/pagopa/pn-frontend/commit/ad68185a42593aeab9cd445e4cd2872ee3e383bb))

## [2.1.4](https://github.com/pagopa/pn-frontend/compare/v2.1.3...v2.1.4) (2023-11-20)

**Note:** Version bump only for package @pagopa-pn/pn-commons

### Bug Fixes

- fix correct mixpanel utility, removed old one ([cd83106](https://github.com/pagopa/pn-frontend/commit/cd831063da0cca6352da04d79f4c870896537259))

## [2.1.3](https://github.com/pagopa/pn-frontend/compare/v2.1.2...v2.1.3) (2023-11-17)

### Bug Fixes

- added mixpanel property to blacklist ([41093d0](https://github.com/pagopa/pn-frontend/commit/41093d07dbdf9a428d167d9fd237786b826c4c2d))

## [2.1.2](https://github.com/pagopa/pn-frontend/compare/v2.1.1...v2.1.2) (2023-11-08)

**Note:** Version bump only for package @pagopa-pn/pn-commons

## [2.0.2](https://github.com/pagopa/pn-frontend/compare/v2.0.2-RC.0...v2.0.2) (2023-10-02)

## [2.0.2-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.1.0...v2.0.2-RC.0) (2023-10-02)

### Bug Fixes

- **pn-8099:** avoid popup block on ios opening the attachment on the same window ([#1005](https://github.com/pagopa/pn-frontend/issues/1005)) ([73718ba](https://github.com/pagopa/pn-frontend/commit/73718ba9e10825073f6943952ff44f29b7866227))

### Features

- **pn-7487:** Refactored pn-commons tests ([#974](https://github.com/pagopa/pn-frontend/issues/974)) ([9104b3b](https://github.com/pagopa/pn-frontend/commit/9104b3b0640abd7ca2cfc45127973feda7e7a69e))
- **pn-7747:** restructured project folders and files ([#994](https://github.com/pagopa/pn-frontend/issues/994)) ([84019fc](https://github.com/pagopa/pn-frontend/commit/84019fc476b053b72d284a6733cd6a5b581ec48f))

## [2.1.1](https://github.com/pagopa/pn-frontend/compare/v2.1.0...v2.1.1) (2023-10-19)

**Note:** Version bump only for package @pagopa-pn/pn-commons

# [2.1.0](https://github.com/pagopa/pn-frontend/compare/v2.1.0-RC.5...v2.1.0) (2023-09-28)

**Note:** Version bump only for package @pagopa-pn/pn-commons

## [2.0.2-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.0.1...v2.0.2-RC.0) (2023-10-02)

### Bug Fixes

- **pn-8099:** avoid popup block on ios opening the attachment on the same window ([#1005](https://github.com/pagopa/pn-frontend/issues/1005)) ([73718ba](https://github.com/pagopa/pn-frontend/commit/73718ba9e10825073f6943952ff44f29b7866227))

## [2.0.1-RC.4](https://github.com/pagopa/pn-frontend/compare/v2.0.1-RC.3...v2.0.1-RC.4) (2023-07-31)

### Bug Fixes

- **pn-6134:** removed css override on paper component ([#921](https://github.com/pagopa/pn-frontend/issues/921)) ([cd3be7c](https://github.com/pagopa/pn-frontend/commit/cd3be7cb8316ef13b7e455a2cdea484d828f6764))
- **pn-6728:** alignment of chip in AppStatus ([#918](https://github.com/pagopa/pn-frontend/issues/918)) ([b0cdd7c](https://github.com/pagopa/pn-frontend/commit/b0cdd7c645085fa510a5296e15c177667eafb746))
- **pn-7120:** mobile filter dialog closes even if filters are invalid ([#914](https://github.com/pagopa/pn-frontend/issues/914)) ([299c8f7](https://github.com/pagopa/pn-frontend/commit/299c8f7dd2c244be30679dc146ff79cb77fa4685))
- **pn-7126:** accessibility of AppStatus page ([#915](https://github.com/pagopa/pn-frontend/issues/915)) ([77f2f37](https://github.com/pagopa/pn-frontend/commit/77f2f372a0f3483c8dbad6ee94143692e2267b4a))

### Features

- **pn-6205:** added localization for others languages ([#916](https://github.com/pagopa/pn-frontend/issues/916)) ([dc8ae08](https://github.com/pagopa/pn-frontend/commit/dc8ae08458fc6adb3fc69d3876ead3ee16e2158d))

## [2.0.1-RC.0](https://github.com/pagopa/pn-frontend/compare/v2.0.0-RC.6...v2.0.1-RC.0) (2023-07-05)

### Bug Fixes

- **pn-6969:** add a11y ([#858](https://github.com/pagopa/pn-frontend/issues/858)) ([2b6e071](https://github.com/pagopa/pn-frontend/commit/2b6e0715016f8a58e25aa56dea1596075e847fc8))
- **pn-6971:** fix a11y in emptystate ([#861](https://github.com/pagopa/pn-frontend/issues/861)) ([f75f8a3](https://github.com/pagopa/pn-frontend/commit/f75f8a38dff8202444af52820ec24e7e8a984f41))
- **pn-7042:** validation mode of notifications filter ([#884](https://github.com/pagopa/pn-frontend/issues/884)) ([5d51671](https://github.com/pagopa/pn-frontend/commit/5d516713b3b4d368fd1810a080647ac628d954fb))

### Features

- **pn-6792:** analog progress event PNALL001 ([#872](https://github.com/pagopa/pn-frontend/issues/872)) ([fbf14bb](https://github.com/pagopa/pn-frontend/commit/fbf14bb2ca625d49ab72d844af1c72bcfaf842ff))
- **pn-6828:** allowed particular accessibility link for one URL pattern / disabled languages other than Italian ([#877](https://github.com/pagopa/pn-frontend/issues/877)) ([d6e5249](https://github.com/pagopa/pn-frontend/commit/d6e524909aca4b85c275254989ce7531dadde4c9))

## [1.5.4](https://github.com/pagopa/pn-frontend/compare/v1.5.3...v1.5.4) (2022-12-23)

### Features

- **pn-1789:** sonar setup for coverage analysis ([#507](https://github.com/pagopa/pn-frontend/issues/507)) ([fdb6c82](https://github.com/pagopa/pn-frontend/commit/fdb6c82f6dc21cbf815041ab0bea470401ecef3d))
- **pn-2981:** delete pageSize greater than 50 ([#525](https://github.com/pagopa/pn-frontend/issues/525)) ([415ad73](https://github.com/pagopa/pn-frontend/commit/415ad73af1ed17fcd366f20196d13f0ad1078ec4))

## [1.5.3](https://github.com/pagopa/pn-frontend/compare/v1.5.2...v1.5.3) (2022-12-14)

### Bug Fixes

- **pn-2838:** special chars sanitized during translation ([#490](https://github.com/pagopa/pn-frontend/issues/490)) ([13ca14a](https://github.com/pagopa/pn-frontend/commit/13ca14aad46ef556699e2a049995e2e8eb70ddd6))
- **pn-2852:** allign recipients denomination regexps to BE ([#506](https://github.com/pagopa/pn-frontend/issues/506)) ([935134f](https://github.com/pagopa/pn-frontend/commit/935134f714c31b0e63f3782af5cea54c7ba270d2))

## [1.5.2](https://github.com/pagopa/pn-frontend/compare/v1.5.1...v1.5.2) (2022-11-29)

### Bug Fixes

- added sonar script in pn-commons ([2712e6a](https://github.com/pagopa/pn-frontend/commit/2712e6a521123968449ddb16433fb1404cc973c8))

### Features

- **pn-785:** added sonar scripts to all packages ([#480](https://github.com/pagopa/pn-frontend/issues/480)) ([56e7456](https://github.com/pagopa/pn-frontend/commit/56e7456929317759916bf88cd03d4a29cc8d513a))

## [1.5.1](https://github.com/pagopa/pn-frontend/compare/v1.5.0...v1.5.1) (2022-11-14)

### Bug Fixes

- **pn-2498:** legal fact not visible when timeline step is expanded ([5392aa2](https://github.com/pagopa/pn-frontend/commit/5392aa2a19076757e2151ab6de1e92ba069b3e33))

### Features

- **pn-2488:** taxonomy code field in new notification page ([765c342](https://github.com/pagopa/pn-frontend/commit/765c34249955cfffd72c3e87b375f42cc6e1b2a8))

# [1.5.0](https://github.com/pagopa/pn-frontend/compare/v1.4.1...v1.5.0) (2022-11-07)

### Bug Fixes

- fixed broken pagopa links ([7e06e34](https://github.com/pagopa/pn-frontend/commit/7e06e347408d825845a6d9b9d9751eaaed8de58e))
- fixed navigation back and forward Area Riservata ([bbd6206](https://github.com/pagopa/pn-frontend/commit/bbd6206f6988cec6a2c91f8c3471abb006253dc5))
- **pn-2204:** remove index.html ending from landing app links ([#440](https://github.com/pagopa/pn-frontend/issues/440)) ([faa5c23](https://github.com/pagopa/pn-frontend/commit/faa5c234bd542f79d4404f9880b411baf135a25d))
- **pn-2392:** differenziate tos acceptance page using mui-italia components ([ec8a3ab](https://github.com/pagopa/pn-frontend/commit/ec8a3ab643f31b79667f28161ef6b1610454dcfe))

### Features

- **2391:** refactoring footer links ([9fc71f5](https://github.com/pagopa/pn-frontend/commit/9fc71f5336848f8cd08ce22b373b2d25874f8300))
- **Pn 2501:** changed copy for Tos and privacy policy acceptance ([#452](https://github.com/pagopa/pn-frontend/issues/452)) ([5fc0608](https://github.com/pagopa/pn-frontend/commit/5fc06084de074e00246d18c14ff373f2e8ec9350))
- **pn-2138:** replaced loading spinner with skeleton to improve UX ([#438](https://github.com/pagopa/pn-frontend/issues/438)) ([a6f5766](https://github.com/pagopa/pn-frontend/commit/a6f576614865ba9015aedfb0307b1b5b2557999c))
- **pn-2261:** Handling failure in API calls to retrieve information, for pa-webapp ([339453a](https://github.com/pagopa/pn-frontend/commit/339453a13afb0666f2439344e42454670680a5cd))
- **pn-2298:** add tos guard ([c4b5a68](https://github.com/pagopa/pn-frontend/commit/c4b5a685bf5b366630e12e8038d74ecab5b619cc))
- **PN-2455:** added subtitle to login courtesy page ([c00759a](https://github.com/pagopa/pn-frontend/commit/c00759afb0218ab6b07c186edd25719ff815ae18))
- **pn-2460:** Edited regex for phone number ([8d8023e](https://github.com/pagopa/pn-frontend/commit/8d8023ef0d4e93ff89f1fb2eea61330c7e5af8dc))

## [1.4.2](https://github.com/pagopa/pn-frontend/compare/v1.4.1...v1.4.2) (2022-10-25)

### Bug Fixes

- **pn-2204:** remove index.html ending from landing app links ([#440](https://github.com/pagopa/pn-frontend/issues/440)) ([faa5c23](https://github.com/pagopa/pn-frontend/commit/faa5c234bd542f79d4404f9880b411baf135a25d))

### Features

- **2391:** refactoring footer links ([9fc71f5](https://github.com/pagopa/pn-frontend/commit/9fc71f5336848f8cd08ce22b373b2d25874f8300))

## [1.4.1](https://github.com/pagopa/pn-frontend/compare/v1.3.1...v1.4.1) (2022-10-18)

### Bug Fixes

- **pn-2048:** Hide legalfacts under macro status when timeline is expanded ([#410](https://github.com/pagopa/pn-frontend/issues/410)) ([7ea4434](https://github.com/pagopa/pn-frontend/commit/7ea4434ba1215349bb19abf636b0a7882c1ed725))
- removed cancelledIun as empty string ([cc58767](https://github.com/pagopa/pn-frontend/commit/cc58767141173d2e76f17e7e8b0f5dfa9b696c1b))

### Code Refactoring

- **PN-1994:** refactor VerifyUser e RequireAuth ([#400](https://github.com/pagopa/pn-frontend/issues/400)) ([50316d1](https://github.com/pagopa/pn-frontend/commit/50316d1ee17a6ebc732fa6774473bdf4db48d79a))

### Features

- **PN-1843:** rework notification sender page in order to make it navigable ([#350](https://github.com/pagopa/pn-frontend/issues/350)) ([67a96c8](https://github.com/pagopa/pn-frontend/commit/67a96c8129d1f0eb60feb5f392bd1ff7c52bdbfe))
- pn-1852 ottimizzare script mixpanel ([d1d7945](https://github.com/pagopa/pn-frontend/commit/d1d79455205a43c13dabaab9e4670339beed7967))
- pn-1942 gestione disservizio e informazioni corrette all'utente ([bc3918a](https://github.com/pagopa/pn-frontend/commit/bc3918a4c34a88fd8fdad9776e40313a85cd4dfe))
- **pn-2007:** update dependencies and move to devDependencies react-scripts p… ([#393](https://github.com/pagopa/pn-frontend/issues/393)) ([a28f16d](https://github.com/pagopa/pn-frontend/commit/a28f16d95ec08aac577204e666773aba0733a765))
- **Pn-2091:** enhanced dropdown usability ([#382](https://github.com/pagopa/pn-frontend/issues/382)) ([f639b02](https://github.com/pagopa/pn-frontend/commit/f639b0297d6128d87c6d6013e5f6d6c5db52ca25))
- **pn-2247:** add PA privacy policy ([#413](https://github.com/pagopa/pn-frontend/issues/413)) ([30decda](https://github.com/pagopa/pn-frontend/commit/30decda962104aefc09ff08d58612950c4405ca1))

### BREAKING CHANGES

- **PN-1994:** this refactoring improves authentication and navigation management, but changes VerifyUser and RequireAuth names and API

- PN-1994 - SessionGuard + RouteGuard working in pf-webapp

- PN-1994 - hook per processo di inizializzazione in steps, aggiunto a pn-commons

- PN-1994 - SessionGuard e RouteGuard operativi in pa-webapp

- PN-1994 - aggiusto messaggio per pa-webapp (manca farlo in pf-webapp)

- PN-1994 - messaggi OK in SessionGuard in pf-webapp

- PN-1994 - pulsanti a AccessDenied

- PN-1994 - pa-webapp, va a AccessDenied in tutti gli accessi senza utente loggato, e non si vedono sidemenu e HeaderProduct

- PN-1994 - gestione utente non loggato in pf-webapp

- PN-1994 - tests degli nuovi componenti RouteGuard e SessionGuard, sia in pf-webapp che in pa-webapp

- PN-1994 - tests (adesso si ci sono)

- PN-1994 - pulizia mocks, componenti deprecati e console.log

- PN-1994 - ultimi aggiustamenti, versione pronta per review

- PN-1994 - ultimi-ultimi aggiustamenti, mo' la smetto davvero

- PN-1994 - modifiche per ridurre cognitive complexity - a meta

- PN-1994 - refactor in SessionGuard di pf-webapp in base a commenti di Carlotta ... eh si, manca farlo in pa-webapp, mi rendo conto solo adesso

- PN-1994 - replico in pa-webapp il refactor su SessionGuard fatto precedentemente in pf-webapp

- PN-1994 - piccolissimo miglioramento a useProcess

- chore: some copy, minimal refactoring and linting

- chore: some linting and some comments removed

- chore: some linting

Co-authored-by: Carlotta Dimatteo <carlotta.dimatteo@pagopa.it>

## [1.3.1](https://github.com/pagopa/pn-frontend/compare/v1.3.0...v1.3.1) (2022-09-27)

### Bug Fixes

- **PN-2248:** added new eventcode to manage a KO in digitalprogress (timeline) ([c5ca9fe](https://github.com/pagopa/pn-frontend/commit/c5ca9fe18f545ab6f3e18d8413215071e1e0d2e1))

# [1.3.0](https://github.com/pagopa/pn-frontend/compare/v1.2.2...v1.3.0) (2022-09-23)

### Features

- **Pn-1851:** cookie script ([#408](https://github.com/pagopa/pn-frontend/issues/408)) ([7c8021d](https://github.com/pagopa/pn-frontend/commit/7c8021d5fcc326bfb1d0a1a7ce8088e9538e5f8d))

## [1.2.2](https://github.com/pagopa/pn-frontend/compare/v0.2.2...v1.2.2) (2022-09-14)

**Note:** Version bump only for package @pagopa-pn/pn-commons

## [0.2.2](https://github.com/pagopa/pn-frontend/compare/v0.2.1...v0.2.2) (2022-09-13)

### Bug Fixes

- **PN-2170:** fixed social links in footer ([2276b30](https://github.com/pagopa/pn-frontend/commit/2276b307ec2893473502307d41ce78ca0dbfab8a))

## [0.2.1](https://github.com/pagopa/pn-frontend/compare/v0.2.0...v0.2.1) (2022-09-12)

### Bug Fixes

- **PN-2000:** fix informativa-privacy and accessibilita links ([1c0ae35](https://github.com/pagopa/pn-frontend/commit/1c0ae35892fb74ee9628d041596b122d71509298))
- **pn-2000:** fix on footer links for pn-website ([c8622ee](https://github.com/pagopa/pn-frontend/commit/c8622eef1cf49cd1ae9920227c9b13464d2bb221))

# [0.2.0](https://github.com/pagopa/pn-frontend/compare/v0.1.11...v0.2.0) (2022-09-06)

### Features

- **PN-2047:** particular handle of status 403 in the response of the exchangeToken BE call ([#372](https://github.com/pagopa/pn-frontend/issues/372)) ([a5fa5f2](https://github.com/pagopa/pn-frontend/commit/a5fa5f22519cbffdc2134e2b74af62779db43045))

## [0.1.10](https://github.com/pagopa/pn-frontend/compare/v0.1.9...v0.1.10) (2022-08-26)

### Bug Fixes

- pn-2068 timeline - visualizzazione stato "invio messaggio di cortesia" ([c3f8ca8](https://github.com/pagopa/pn-frontend/commit/c3f8ca897d09c8ade4ac143ac0e03e6f49ca1902))

## [0.1.9](https://github.com/pagopa/pn-frontend/compare/v0.1.8...v0.1.9) (2022-08-12)

### Bug Fixes

- **pn-2052:** Fixed CSS alignment or legal facts in timeline ([#370](https://github.com/pagopa/pn-frontend/issues/370)) ([cfa48da](https://github.com/pagopa/pn-frontend/commit/cfa48dab951e40169c498087bcec1472524c1977))

### Features

- **PN-2030:** Added new page 'Dichiarazione Accessibilità' to landing webapp, replaced link in footer ([#371](https://github.com/pagopa/pn-frontend/issues/371)) ([5196998](https://github.com/pagopa/pn-frontend/commit/5196998a9b34bc8e0d39d0853ffb4220bce968d9))

## [0.1.8](https://github.com/pagopa/pn-frontend/compare/v0.1.7...v0.1.8) (2022-08-10)

### Bug Fixes

- **Pn-2026:** filters date are set after checkin notification detail ([#365](https://github.com/pagopa/pn-frontend/issues/365)) ([4154e56](https://github.com/pagopa/pn-frontend/commit/4154e56a2c68181d037b84aeb582d85d5d44e7be))

### Features

- **PN-1947:** user validation in sessionStorage ([#360](https://github.com/pagopa/pn-frontend/issues/360)) ([6a2922c](https://github.com/pagopa/pn-frontend/commit/6a2922c0f442d8433e3fce049645a2bb99811d1f))

## [0.1.7](https://github.com/pagopa/pn-frontend/compare/v0.1.6...v0.1.7) (2022-08-09)

### Bug Fixes

- **pn-1984:** fixed expired session check for pf ([d8d0920](https://github.com/pagopa/pn-frontend/commit/d8d09208ca6c33ff97e50d68513cd2bcfb717202))

## [0.1.6](https://github.com/pagopa/pn-frontend/compare/v0.1.5...v0.1.6) (2022-08-05)

### Features

- pn-1702 url pagamento recuperato da be ([6891f2d](https://github.com/pagopa/pn-frontend/commit/6891f2dccf4e0ef5fd4c0174fb7a62ee80969e97))
- **pn-1926:** timeline new copy and new status ([#359](https://github.com/pagopa/pn-frontend/issues/359)) ([6f92d1c](https://github.com/pagopa/pn-frontend/commit/6f92d1cb94fc018fe4fee3a4076bfa0703f9682a))

## [0.1.5](https://github.com/pagopa/pn-frontend/compare/v0.1.4...v0.1.5) (2022-08-03)

### Bug Fixes

- pn 1923 legalfacts differentiation labels ([#343](https://github.com/pagopa/pn-frontend/issues/343)) ([8421679](https://github.com/pagopa/pn-frontend/commit/8421679ebb3981e40f741af8cc085b0f5d35c960))
- **PN-1984:** expired session handler([#349](https://github.com/pagopa/pn-frontend/issues/349)) ([314643e](https://github.com/pagopa/pn-frontend/commit/314643e5ae94c46da9871acca165bf109e0a28e6))

### Features

- pn-1850 nome ente da api ([02c262c](https://github.com/pagopa/pn-frontend/commit/02c262c6def6646c00e75e7f24f067d43129d0c7))

## [0.1.4](https://github.com/pagopa/pn-frontend/compare/v0.1.3...v0.1.4) (2022-08-01)

### Features

- pn 1295 pn-commons internationalization ([#295](https://github.com/pagopa/pn-frontend/issues/295)) ([ab48285](https://github.com/pagopa/pn-frontend/commit/ab4828551601ad00d4307288cb7a57900d3c487d))
- pn 1631 change language ([#297](https://github.com/pagopa/pn-frontend/issues/297)) ([fe70df7](https://github.com/pagopa/pn-frontend/commit/fe70df7475715c6c11092405997db95b4cfe732b))
- pn 1779 lazy loading ([#341](https://github.com/pagopa/pn-frontend/issues/341)) ([00c51a0](https://github.com/pagopa/pn-frontend/commit/00c51a083619a1648b372552179cb4e3252100e6))
- pn 1908 release version in code and reachable from running app ([#344](https://github.com/pagopa/pn-frontend/issues/344)) ([eb6cd3a](https://github.com/pagopa/pn-frontend/commit/eb6cd3a662974f9a85407b4c6a9714c2e9350fe3))
- pn 969 internationalization for sender app ([#330](https://github.com/pagopa/pn-frontend/issues/330)) ([9a7b62c](https://github.com/pagopa/pn-frontend/commit/9a7b62c2aa82ebbea69c1927547a7cb296268c50))
- pn-1558 chiamata ad api lista enti solo quando necessario ([c895249](https://github.com/pagopa/pn-frontend/commit/c895249837b66084c282b858e07fb267b23a8454))
- pn-1777 suddivisione pn-commons ([8e0f409](https://github.com/pagopa/pn-frontend/commit/8e0f409843a501b00c048520c06e71183d1e37ca))
- pn-1904 personafisica-login - usato componente Layout di pn-commons ([68efaac](https://github.com/pagopa/pn-frontend/commit/68efaac1bd08d9fdf81cc7f57df9cedba237c4a1))
