# Changelog

## [0.39.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.38.0...0.39.0) (2026-12-04)


### Features

* add accessibilities parameter to filter treks (closes [#234](https://github.com/GeotrekCE/Geotrek-rando-widget/issues/234)) ([b57d19f](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/b57d19f1b934f1a98230fb7f1e31019aa72643e9))

## [0.38.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.37.0...0.38.0) (2026-11-27)


### Features

* add IDs filter parameters for all modules (closes [#59](https://github.com/GeotrekCE/Geotrek-rando-widget/issues/59), closes [#214](https://github.com/GeotrekCE/Geotrek-rando-widget/issues/214)) ([ac65b1b](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/ac65b1b1833fa45c946ba0e7fb9387f21d813e8f))

## [0.37.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.36.1...0.37.0) (2026-11-25)


### Features

* add outdoor-practices parameter to filter outdoor sites ([459c5fd](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/459c5fdaf57216f41e11924eb964bd568009d255))

## [0.36.1](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.36.0...0.36.1) (2026-11-10)


### Bug Fixes

* fit map bounds when only outdoor mode is active ([b068bb9](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/b068bb9477a26318c61e53817b0dbdedbc5a34ab))

## [0.36.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.35.5...0.36.0) (2026-09-11)


### Features

* sanitize rich text HTML fields with DOMPurify to prevent XSS ([6411643](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/641164381e3a6f7ed1dae334837541b7749bed36))


### Bug Fixes

* use textContent and escape names in map popups to prevent XSS ([de812c7](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/de812c71c23b4c6f3e7f0b00a57b751146eca453))

## [0.35.5](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.35.4...0.35.5) (2026-08-19)


### Bug Fixes

* handle uninitialized cities in outdoor detail view ([131bec0](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/131bec01c67750ae4a91af40ee2375d1ae2c9212))

## [0.35.4](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.35.3...0.35.4) (2026-07-30)


### Bug Fixes

* prevent caching of custom GeoJSON layers at init ([b3276e3](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/b3276e3ef77132be7fc26e9cad0640b9ae5a532e))

## [0.35.3](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.35.2...0.35.3) (2026-07-30)


### Bug Fixes

* prevent caching of custom GeoJSON layers ([4e538bb](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/4e538bb8ea156c3084bad0a4f26bc96722a2139e))

## [0.35.2](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.35.1...0.35.2) (2026-07-22)


### Bug Fixes

* fetch all pages for ratings ([a1d224d](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/a1d224d389bcf476d8c4d9a940f44c809f304b73))

## [0.35.1](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.35.0...0.35.1) (2026-07-15)


### Bug Fixes

* allow HTML in sensitiveAreasDescription translation ([3b92898](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/3b928986152649100d85020291753399190d02c6))

## [0.35.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.34.0...0.35.0) (2026-07-15)


### Features

* add support for sensitive area rules ([ae5c67c](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/ae5c67c4dd0105e86b883d75ff13e846a2c5819b))

## [0.34.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.33.0...0.34.0) (2026-06-23)


### Features

* add customLayersRefreshInterval property to automatically refresh custom layers ([29ceca2](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/29ceca259361fb2ba52602bcd6c62c41ae827ae6))

## [0.33.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.32.1...0.33.0) (2026-06-22)


### Features

* add support for custom WMS, tile, and GeoJSON layers to grw-map component ([d32e154](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/d32e154a33d534decb3c171139b0ae442453cbc9))


### Bug Fixes

* add file existence checks and error handling to compression script ([76ba952](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/76ba9529b5d9a6c8ffaff61742ea7e26d689f030))

## [0.32.1](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.32.0...0.32.1) (2026-06-05)


### Bug Fixes

* optimize city data fetching by querying only required IDs based on provider contents instead of fetching all cities. ([fdd4de4](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/fdd4de44bf82afa0ffb6c89f8118ad05cb7248e6))

## [0.32.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.31.0...0.32.0) (2026-04-22)


### Features

* defer map layer visibility updates until the trek detail component has been scrolled ([b8f6ab3](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/b8f6ab3e7b53ae7e288df25cf0510199a756b42f))


### Bug Fixes

* ensure map bounds are applied after invalidating size in componentDidUpdate ([91bbb9b](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/91bbb9baf7e6759f2abe839a362a39515e2c5c78))
* prevent race conditions in map layer rendering by implementing AbortController for async data fetching and removal operations ([f23e046](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/f23e046f567da02ad2be754d4d44b7a665ca1784))

## [0.31.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.30.5...0.31.0) (2026-03-11)


### Features

* Implement responsive styling for cards by introducing a large-view host class. ([c0552bc](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/c0552bc5d3e40df3df58e0c991ddaca412841d76))
* Refactor detail component layouts to use flexbox for proper sizing and scrolling ([5db7c79](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/5db7c79aa71e6c1f2391e1dbd7f7d6e31a33b801))


### Bug Fixes

* adjust IntersectionObserver threshold to 0 and move target refs to parent containers for improved visibility detection ([2835813](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/2835813a390e14a316dacaf380a5bc6a99785cdb))

## [0.30.5](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.30.4...0.30.5) (2026-02-23)


### Bug Fixes

* horizontal scrollbar visibility ([627489a](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/627489a7ea1743067aa5d38384d9e9f5729391fc))

## [0.30.4](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.30.3...0.30.4) (2026-01-15)


### Bug Fixes

* handle unexpected data for cities to load ([490f4ea](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/490f4ea64412a1e492ce8c43271a3869d269c582))
* tests ([2355bd5](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/2355bd535508aae7fdb1ab08ca1bd5237103ef92))

## [0.30.3](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.30.2...0.30.3) (2026-01-14)


### Bug Fixes

* cities to load ([3536bce](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/3536bce7fb906e9d6095a369c2a234973117e952))

## [0.30.2](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.30.1...0.30.2) (2026-01-08)


### Bug Fixes

* rename parts ([7751b88](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/7751b8866ffdcffb70fe1dc6a99096f68f3ddc06))

## [0.30.1](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.30.0...0.30.1) (2025-09-24)


### Bug Fixes

* exclude treks without departure ([a560d38](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/a560d38adb7b9ac3213328de716a3e3d5b8e5d52))
* extended fab style ([8a35907](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/8a359079a2e2c266741a12bbc721f05cad279421))

## [0.30.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.29.2...0.30.0) (2025-07-31)


### Features

* improve trek detail loading ([bd64c2c](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/bd64c2cb95c4f8ca7e097c2af24f02fd708e0aad))

## [0.29.2](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.29.1...0.29.2) (2025-06-23)


### Bug Fixes

* edit arrow text ([48d6c87](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/48d6c8726ea519bf7ac8a574d89081a3ceb9ec1a))

## [0.29.1](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.29.0...0.29.1) (2025-06-23)


### Bug Fixes

* add arrow repeat option ([d553e63](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/d553e63781d56fc2658effb4726406bb794f7e95))

## [0.29.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.28.0...0.29.0) (2025-06-19)


### Features

* add state class to grw-map-visibility-button-container ([125f5b1](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/125f5b17826ab687b8d0267cdcaafc774650ef4d))


### Bug Fixes

* add signage img part ([163f360](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/163f3607a6df6f6bb4fc5a2f7af41dbeadc7728e))
* arrow along the trek line ([771aeb8](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/771aeb8b02fe1e637dd9d8c0bad8c35cf16f8a35))
* locate icon to blue ([b7ebd21](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/b7ebd21d6035e3e93c6abb49fcd09fccfa582a65))

## [0.28.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.27.4...0.28.0) (2025-06-10)


### Features

* use dynamic y axis min and max for elevation chart ([aac126f](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/aac126f78467d1d54b9fbc341717afe6131d9a54))


### Bug Fixes

* use city code for weather if exist else id ([03701e1](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/03701e126c97546a3479d835d101aca2038b00ad))

## [0.27.4](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.27.3...0.27.4) (2025-05-20)


### Bug Fixes

* add missing part and class ([9db65c1](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/9db65c18e1d2e4b72aa8053d2aa1c09c8f7524b5))

## [0.27.3](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.27.2...0.27.3) (2025-03-04)


### Bug Fixes

* toggle slot visibility ([45ff9f2](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/45ff9f2f4b9f9759a47bf845a0fd5ea98b142e32))

## [0.27.2](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.27.1...v0.27.2) (2025-01-23)


### Bug Fixes

* maxZoom as prop ([24c2076](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/24c207695a419d3f1193896f6407ef40f5ba17df))

## [0.27.1](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.27.0...0.27.1) (2025-01-22)


### Bug Fixes

* requests ([52832e5](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/52832e5bba46a14d3a4e6166746b0b9d342a0ce4))

## [0.27.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.26.0...0.27.0) (2025-01-22)


### Features

* handle pagination ([cb2080a](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/cb2080a1cd0d688e40203d9076cc3df122701a98))

## [0.26.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.25.0...0.26.0) (2025-01-16)


### Features

* improve offline trek and outdoor ([a031397](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/a0313973d9b9f7a6d0380ce919008067643d576b))


### Bug Fixes

* download trek ([7b816de](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/7b816de111dfc56bd084f67707716e41f7a844d3))

## [0.25.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.24.2...0.25.0) (2025-01-06)


### Features

* improve display of signage on map ([5681fca](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/5681fca6dc5e731780c7697ccb3cb52a65221a5a))

## [0.24.2](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.24.1...0.24.2) (2024-10-15)


### Bug Fixes

* header height on grw app ([5e4f0be](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/5e4f0be2ea8eee2236ca073a8ceffc73d91a795f))

## [0.24.1](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.24.0...0.24.1) (2024-10-10)


### Bug Fixes

* handle modal details with outdoor site ([8e706a5](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/8e706a544c710c9e18511bdb1f4afb90b4b25781))
* outdoor site fit bounds ([cb626ad](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/cb626adac7b9308ffccd92eed971cea79f918865))

## [0.24.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.23.1...0.24.0) (2024-10-08)


### Features

* add toggle elevation visibility button ([9e2ff25](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/9e2ff25940f89f01554e5ebe5303104736014864))
* add toggle slot visibility component ([4bdb506](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/4bdb506b88f06d2586ff484d38d0b5fe6318b548))


### Bug Fixes

* improve ui ([a71b44d](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/a71b44d4063ac36b0234ac327cfb51fc307319ea))
* improve ui ([b3c5b2d](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/b3c5b2d38b615c045baf7bf09592a1bbd571fc80))

## [0.23.1](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.23.0...0.23.1) (2024-09-18)


### Bug Fixes

* add translations ([0c8e28e](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/0c8e28efc027914c7cd609df2f4f0ffa296366e3))

## [0.23.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.22.0...0.23.0) (2024-09-17)


### Features

* show user heading ([536a39e](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/536a39e0e8059ffe710d87e2bdacb7bfae75d851))

## [0.22.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.21.1...0.22.0) (2024-09-16)


### Features

* add grw details modal ([f3c946a](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/f3c946af0236abb40d406aee3656692592017903))

## [0.21.1](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.21.0...0.21.1) (2024-09-02)


### Bug Fixes

* write tiles in store ([4c4085d](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/4c4085dc556e4614669cc6aebf5770a4b3c780c9))

## [0.21.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.20.0...0.21.0) (2024-07-31)


### Features

* add elevation customization option ([00ac56c](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/00ac56c49e5d25b4f9035786c3dda2a3db29896a))
* add marker customization option ([2a3955b](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/2a3955b7f33b5b5d4097aac5a38790c650efe63e))
* add signages layer ([6f46c00](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/6f46c0036dbd776ab8965caa6695dc1035514337))
* add ui customization option ([e71578e](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/e71578ec97bec705bebf0acb13c62eb0956f1075))


### Bug Fixes

* detail container height ([7781a86](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/7781a8684e7f8863d2fadbe10cccd4c566c69c15))

## [0.20.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.19.1...0.20.0) (2024-06-06)


### Features

* add offline parameter to treks and outdoor sites providers ([5239ac0](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/5239ac0912e505aee07a1ef6ed8ca915a6bfc1ea))
* handle independant trek card click ([10a4048](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/10a4048919755e3543e6a0b0cbe033d24dc458c2))

## [0.19.1](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.19.0...0.19.1) (2024-06-04)


### Bug Fixes

* fit bounds ([46b8e46](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/46b8e4618c78f553db53d7ba42f0656f25494574))

## [0.19.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.18.2...0.19.0) (2024-05-31)


### Features

* add offline confirm modal component ([b4c50f2](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/b4c50f2639ca972495f0beaac9940380e1c5dd70))


### Bug Fixes

* use url if thumbnail is empty ([9850b1f](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/9850b1f1fbc216f3a95df6ca3e4514b544e72bc5))

## [0.18.2](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.18.1...0.18.2) (2024-05-23)


### Bug Fixes

* prev next button display ([03a6acf](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/03a6acf8f67fab0a0e399b3145cd1378172d555e))

## [0.18.1](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.18.0...0.18.1) (2024-05-23)


### Bug Fixes

* edit translation ([0c0d4b8](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/0c0d4b8c2af51073190235ec84d3d4a10664ee59))
* improve swiper display ([98150db](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/98150dbc3e4fe4533f47f53f54338b02bfc0ac49))
* storybook ([f696ecb](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/f696ecb7d35e1faea1f6b04d55151626c4c519b5))

## [0.18.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.17.0...0.18.0) (2024-05-22)


### Features

* improve component usage independently ([453cbae](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/453cbae93a2f437fe7529a0775e16d6fab5b7596))

## [0.17.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.16.0...0.17.0) (2024-05-22)


### Features

* add outdoor site types filter ([bbacd30](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/bbacd30bc417d608e1b05021c0b6824cbcaacb2f))


### Bug Fixes

* trek detail observers ([9154f3d](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/9154f3dc12ed761d247585f3acbc4b936f4da56f))

## [0.16.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.15.0...0.16.0) (2024-05-21)


### Features

* custom translation ([8b106a0](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/8b106a051f901fde43ecd3ec6bb0d676ffaf7a83))
* display more outdoor data ([429ae8e](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/429ae8e5df2f678c8bacf6895b1a212ce06b6108))

## [0.15.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.14.0...0.15.0) (2024-05-15)


### Features

* improve offline outdoor ([96df975](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/96df975c7527b9342abb6c8d990b024f72e1c227))


### Bug Fixes

* check values on select filter ([6e50a6b](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/6e50a6bb0845057daef9e34ce4c40076dc68baf5))
* trek fit bounds ([4e56120](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/4e56120fb27c65c90d8ef1410d3a9d5b9690a203))

## [0.14.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.13.0...0.14.0) (2024-04-25)


### Features

* add accessiblities field to outdoor detail page ([bcd0e04](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/bcd0e0442992ef38811cbbe492c9ea78f396b2b4))
* handle offline outdoor ([8765356](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/8765356c9cd8f0b82dbc3b7b08a027454c4ed2b8))


### Bug Fixes

* change order of sections ([a4efdda](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/a4efddaef80c9d6be461e5d8fe678df53ff9f32c))

## [0.13.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.12.1...0.13.0) (2024-04-11)


### Features

* add color-clusters and color-markers properties ([9c0f055](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/9c0f055840696d2881f9becb45d62b50a9ebc32a))

## [0.12.1](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.12.0...0.12.1) (2024-04-11)


### Bug Fixes

* handle roboto from assets ([d1b96b8](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/d1b96b8d9453653efbb6b934b5bc41af8bf18ba1))

## [0.12.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.11.1...0.12.0) (2024-04-11)


### Features

* add outdoor ([4e36f9f](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/4e36f9fcd5711dfc8aad005b11e3ec4edf8cc4f9))


### Bug Fixes

* handle roboto from assets ([a7f8691](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/a7f869113a6e05d12230b8701e049b70e342bb06))

## [0.11.1](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.11.0...0.11.1) (2024-03-21)


### Bug Fixes

* handle roboto from assets ([1310ce9](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/1310ce939dc7e1328fb9a49b4524a07c808f274a))

## [0.11.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.10.1...0.11.0) (2024-03-21)


### Features

* create sw on www target ([cb5558b](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/cb5558b0bd9a7b68ac24e73e624f2be2de6ee0e3))


### Bug Fixes

* handle roboto from assets ([85ba81f](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/85ba81f710183ce0b4e2988ed4112ac11d858a66))

## [0.10.1](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.10.0...0.10.1) (2024-03-21)


### Bug Fixes

* optimize offline ([dbd88a1](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/dbd88a10546af540613d5ffeef0c828a678342b8))


### Performance Improvements

* add alt attributes to all images to improve accessibility ([010e9ef](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/010e9efc8c5a5eaf973c8f4253eadd010a466056))

## [0.10.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/geotrek-rando-widget-0.9.0...geotrek-rando-widget-0.10.0) (2024-03-19)


### Features

* android and ios applications ([3a2a1dc](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/3a2a1dcc375470ae32b958a2716c4fc9c28ac2ea))

## [0.9.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/geotrek-rando-widget-0.8.1...geotrek-rando-widget-0.9.0) (2024-03-14)


### Features

* add loop to images slider ([c468673](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/c4686735420a9ed379ad64e128599ddd950ae1f2))
* handle offline treks ([4e4d26c](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/4e4d26c2d957ee7c4541a64b17bb3e699464819b))
* handle pdf portal ([cc08f0a](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/cc08f0a21cb80ce166ce7b427aed34e4f2bba735))
* **lang:** edit fr information places ([af707e5](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/af707e5415be87d6dd853d1dcd6a8e8febee67e2))


### Bug Fixes

* add default image in list for touristic contents and touristic events ([2c0d8ce](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/2c0d8cef2b42284b4871ead2a52b73c76b1507eb))
* add labels filter to treks and trek provider ([8a65a60](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/8a65a606428473675e0a9aa2cb6fb49ebf33284b))
* add parts on leaflet html ([3958a7e](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/3958a7e1f3e6e34304d3a8287405ee6f3d5568e1))
* buttons color ([118531f](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/118531f00b388ccfe877ef81bb88f66936e8dd02))
* filter offline trek contents ([af764ae](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/af764ae1207190c4ec96f7393f199c809ae28968))
* handle checked switch value ([e17e7e5](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/e17e7e5f803c55d11d0e16d78fb3095bd5a999a3))
* handle content height with languages header ([17578c2](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/17578c23fae7edcb4a44d80aa2e2e25ae4067cb0))
* handle touristic event without type ([b158feb](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/b158febdcaa5803e186b050f163774691a5cb7c5))
* header height ([41107ed](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/41107ed8ce2c04a786a9fe6f1eda7b0542f52fe3))
* switch color ([59c6338](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/59c63389fdf34ac6befc2735378ed65c922101ab))

## [0.8.1](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.8.0...0.8.1) (2024-03-07)


### Bug Fixes

* filter offline trek contents ([af764ae](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/af764ae1207190c4ec96f7393f199c809ae28968))
* handle checked switch value ([e17e7e5](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/e17e7e5f803c55d11d0e16d78fb3095bd5a999a3))

## [0.8.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.7.1...0.8.0) (2024-03-06)


### Features

* handle pdf portal ([cc08f0a](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/cc08f0a21cb80ce166ce7b427aed34e4f2bba735))

### Bug Fixes

* improve image card style

## [0.7.1](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.7.0...0.7.1) (2024-03-06)


### Bug Fixes

* buttons color ([118531f](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/118531f00b388ccfe877ef81bb88f66936e8dd02))
* header height ([41107ed](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/41107ed8ce2c04a786a9fe6f1eda7b0542f52fe3))
* switch color ([59c6338](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/59c63389fdf34ac6befc2735378ed65c922101ab))

## [0.7.0](https://github.com/GeotrekCE/Geotrek-rando-widget/compare/0.6.0...0.7.0) (2024-03-06)


### Features

* add loop to images slider ([c468673](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/c4686735420a9ed379ad64e128599ddd950ae1f2))
* beta - handle offline treks ([4e4d26c](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/4e4d26c2d957ee7c4541a64b17bb3e699464819b))
* **lang:** edit fr information places ([af707e5](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/af707e5415be87d6dd853d1dcd6a8e8febee67e2))


### Bug Fixes

* handle content height with languages header ([17578c2](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/17578c23fae7edcb4a44d80aa2e2e25ae4067cb0))
* handle touristic event without type ([b158feb](https://github.com/GeotrekCE/Geotrek-rando-widget/commit/b158febdcaa5803e186b050f163774691a5cb7c5))

### New parameters

* enable-offline
* global-tiles-min-zoom-offline
* global-tiles-max-zoom-offline
* trek-tiles-min-zoom-offline
* trek-tiles-max-zoom-offline
