# Platform strategy

The source project stays platform-neutral. Each platform gets its own integration layer and build instructions.

| Destination | First use | Later work |
|---|---|---|
| Own web preview | Small tester group | Deploy a public build from the private source repository; keep build output separate from source |
| Poki | Upload a prototype for playtesting | Follow current developer portal, moderation, SDK, and QA requirements |
| CrazyGames | Use its preview/testing flow | Integrate the current HTML5 SDK and follow its Basic/Full Launch process |
| itch.io | Early HTML5 release | Upload a ZIP containing `index.html` and every required local asset |

## What the current platform documentation says

- **Poki:** Prototype builds are accepted for testing. New uploads first pass content moderation. Playtesting provides 10 player recordings per test. The Player Fit Test uses 500 players; Poki currently describes 3+ minutes average playtime and 25%+ of plays over 3 minutes as a healthy result. Web Fit Test then measures category-page performance. Final review considers quality, originality, and category fit.
- **CrazyGames:** A Preview tool is available before submission. Games go through QA and a two-stage Basic Launch / Full Launch process. SDK integration is used for platform features and monetization.
- **itch.io:** A browser-playable HTML game can be uploaded as a ZIP. The ZIP must include `index.html` and all files needed by the game.

Official references:

- Poki: https://developers.poki.com/guide/adding-your-game
- Poki testing: https://developers.poki.com/guide/how-testing-works
- Poki final review: https://developers.poki.com/guide/final-review
- CrazyGames: https://docs.crazygames.com/
- itch.io HTML5: https://itch.io/docs/creators/html5

## Important constraints

- A private source repository does not mean published game files are private. A browser game must be delivered to the player's browser.
- Do not embed a live GitHub repository page into a platform. Upload the web build in the platform's expected format.
- Platform SDKs must be isolated from the core simulation so one platform's API cannot break another build.
- Do not display ads in the local development build.
- Do not add analytics until the chosen provider, consent model, and platform rules are clear.
- Platform acceptance and revenue are never guaranteed.
