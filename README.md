# Game Dev Workshop

A collaborative visual wiki for game artists, developers and curious players. Look up a term, see what changes on screen and learn why a team would use it. The focus is on clear introductions, hands-on comparisons and sources worth exploring.

Explore **288 entries across 25 topics**. Every article includes an interactive example, an original illustration and at least two references. Adjust the controls as you read, enlarge a diagram or copy a link with your settings.

Try one of [six learning paths](http://127.0.0.1:4173/learn/) with 31 guided experiments. Start with [How does a game render a frame?](http://127.0.0.1:4173/learn/render-a-frame/), predict what will change, adjust the live scene and check the result. Progress stays in your browser.

The [3D studio](http://127.0.0.1:4173/studio/) indexes all 288 examples. Of these, 233 are focused Three.js studies and 55 use one of 25 rendering experiments in a Blender-built temple. The site also includes 272 paired diagrams (256 adjustable), 21 effect labs and 301 sources with reading notes. Each study explains what it models and where the analogy ends.

## Run locally

Use Node.js 22.12 or later and run these commands from the project directory.

```sh
npm ci
npm run build
npm start
```

Open [the workshop](http://127.0.0.1:4173/), [try the labs](http://127.0.0.1:4173/demo/) or [browse the index](http://127.0.0.1:4173/browse/). On Windows, double-click `Start.cmd` to install, build if needed and open the site. Use `npm run verify` with Chrome for the browser checks.

After the first successful setup, the browser keeps lessons, diagrams, demos and compact illustrations offline. Select **Offline access** in the footer to save all full-size images.

The [Agents guide](http://127.0.0.1:4173/agents/) turns a game design goal and project constraints into a brief for comparing techniques, planning changes or implementing and verifying a feature. Agents can start at [llms.txt](http://127.0.0.1:4173/llms.txt) and the [JSON catalog](http://127.0.0.1:4173/api/catalog.json) on the local server. See [maintenance and deployment](docs/maintaining.md) for the data format, offline behavior and opt-in Pages workflow.

Use `npm run editorial` to inspect coverage and outstanding reviews in `editorial/index.html`. See the [editorial workflow](docs/maintaining.md#editorial-inventory) for review criteria and evidence.

## Contribute

- [Suggest a topic](https://github.com/MithrilMan/game-dev-workshop/issues/new?template=topic.yml) that the wiki should explain.
- [Recommend a source](https://github.com/MithrilMan/game-dev-workshop/issues/new?template=source.yml) and point to the section that helps.
- [Correct an entry](https://github.com/MithrilMan/game-dev-workshop/issues/new?template=correction.yml) or open a focused pull request.

Check [existing issues](https://github.com/MithrilMan/game-dev-workshop/issues?q=is%3Aissue) first. See [Contributing](CONTRIBUTING.md) for editorial and review guidance. Public submissions must be safe to share.

By [MithrilMan](https://github.com/MithrilMan) · [X / Twitter](https://x.com/FabioAngela79)
