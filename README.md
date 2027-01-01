# Game Dev Workshop

[**Explore the wiki**](https://mithrilman.github.io/game-dev-workshop/) · [All terms](https://mithrilman.github.io/game-dev-workshop/browse/) · [Learning paths](https://mithrilman.github.io/game-dev-workshop/learn/) · [3D studio](https://mithrilman.github.io/game-dev-workshop/studio/) · [Agents](https://mithrilman.github.io/game-dev-workshop/agents/)

A collaborative visual encyclopedia for game artists, audio designers and developers. Look up a term, change a parameter and see or hear what happens. Each lesson explains the idea, where it helps, what the demo approximates and where to learn more.

[![A traveller overlooking a crystal observatory, an aqueduct and a lake at dusk](public/art/observatory-small.webp)](https://mithrilman.github.io/game-dev-workshop/)

## Try it

- [Scene Evolution](https://mithrilman.github.io/game-dev-workshop/evolution/) — build seven interactive scenes with 60 techniques. Follow a dragon’s fire attack, inspect wet reflections around a sports coupe or track a scout behind cover. Play the sequence to reveal each effect in motion. Choose one of four cameras per scene or fly freely, then share the view. Copy your mix into an implementation brief or [browse the scene data](https://mithrilman.github.io/game-dev-workshop/api/scenes.json).
- [Ambient occlusion](https://mithrilman.github.io/game-dev-workshop/terms/ambient-occlusion/#playground) — drag the divider across the pedestal and change the sampling radius.
- [Learning paths](https://mithrilman.github.io/game-dev-workshop/learn/) — work through 31 experiments and six interactive challenges. [Relight a compass](https://mithrilman.github.io/game-dev-workshop/learn/build-a-material/albedo/) or [track what a scout remembers](https://mithrilman.github.io/game-dev-workshop/learn/tactical-visibility/#challenge).
- [Build an implementation brief](https://mithrilman.github.io/game-dev-workshop/agents/) — give a coding agent a gameplay goal and engine constraints. Start with [llms.txt](https://mithrilman.github.io/game-dev-workshop/llms.txt) or the [JSON catalog](https://mithrilman.github.io/game-dev-workshop/api/catalog.json).

Already know the effect you want? Send your agent the lesson and tell it what to adapt. If you only know what looks wrong, try this with a screenshot of your scene.

> The props in my game look like they're floating. Use https://mithrilman.github.io/game-dev-workshop/ to compare possible fixes for my renderer. Recommend one, explain why and link me to the demo so I can try it before we change the game.

**294 entries across 26 topics** each have a live comparison, a question with feedback, an illustration and at least two references. Try [Audio & music](https://mithrilman.github.io/game-dev-workshop/topics/audio-music/) to compare ducking, voice limits, musical timing and layers. Or start with [Albedo](https://mithrilman.github.io/game-dev-workshop/terms/albedo/#playground). Move the lamp, watch the two color readings, then paint a shadow into the texture.

The main examples include 234 focused Three.js studies, 50 lessons sharing 32 rendering experiments, four drawn art studies, the material compass, one interactive storyboard and four Web Audio studies. Explore 293 visual breakdowns (286 adjustable), 23 effect labs and 364 sources.

## Contribute

[Suggest a topic](https://github.com/MithrilMan/game-dev-workshop/issues/new?template=topic.yml), [recommend a source](https://github.com/MithrilMan/game-dev-workshop/issues/new?template=source.yml) or [report a correction](https://github.com/MithrilMan/game-dev-workshop/issues/new?template=correction.yml). Check [existing issues](https://github.com/MithrilMan/game-dev-workshop/issues?q=is%3Aissue) first. Focused pull requests are welcome. See [Contributing](CONTRIBUTING.md) and the [editorial workflow](docs/maintaining.md#editorial-inventory). Track proposed studies in the [proposal register](editorial/proposals.json).

## Run locally

Use Node.js 22.12 or later. On Windows, double-click `Start.cmd`. Otherwise run the following commands and open [the local server](http://127.0.0.1:4173/).

```sh
npm ci
npm run build
npm start
```

After setup the lessons, demos and compact illustrations work offline. Select **Offline access** in the footer to save full-size artwork. Use `npm run verify` with Chrome for browser checks and `npm run editorial` for the [coverage report](editorial/index.html). See [maintenance and deployment](docs/maintaining.md).

## Reuse

Code is available under [MIT](LICENSE). Original educational content, diagrams and artwork are available under [CC BY 4.0](public/CC-BY-4.0.txt) to the extent we hold the rights. The project name and logos are reserved as branding. See [scope, attribution and third-party credits](public/credits.txt).

By [MithrilMan](https://github.com/MithrilMan) · [X / Twitter](https://x.com/FabioAngela79)
