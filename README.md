# Spin Wheel JS

A tiny, dependency-free **spin the wheel** script for the browser. Draws a colourful wheel on a `<canvas>`, picks a fair winner with the Web Crypto API, supports weighted slices and eases to a smooth stop.

> **Need a ready-made wheel?** Use the free online version at **[WheelySpin](https://wheelyspin.com/)**. It has 170+ wheels, 59 templates, custom colours, sounds and sharing, with no sign-up.

## Quick start

```html
<canvas id="wheel" width="400" height="400"></canvas>
<button id="go">Spin</button>

<script src="spin-wheel.js"></script>
<script>
  const wheel = new SpinWheel(document.getElementById('wheel'), {
    items: ['Ava', 'Ben', 'Chloe', 'Daniel', 'Emma', 'Farah']
  });
  document.getElementById('go').onclick = async () => {
    const winner = await wheel.spin();
    alert('Winner: ' + winner);
  };
</script>
```

Put a pointer on the **right side** of the canvas: that is where the wheel lands.

### Weighted slices

```js
wheel.setItems([
  { label: 'Grand prize', weight: 1 },
  { label: 'Sticker',     weight: 5 },
  { label: 'Try again',   weight: 10 }
]);
```

Each slice is drawn in proportion to its weight, so what people see matches the real odds. A [prize wheel](https://wheelyspin.com/prize-wheel-spinner/) works the same way.

## Options

| Option | Default | Description |
|---|---|---|
| `items` | `['Yes', 'No']` | Strings, or `{ label, weight }` objects |
| `colors` | 8 bright colours | Slice colours, repeated in order |
| `duration` | `4000` | Spin time in milliseconds |

## How the fairness works

1. The winner is chosen **first** with `crypto.getRandomValues`, weighted by slice size.
2. The wheel then animates to a random point inside that slice.

The animation never decides the result, so frame rate or easing can't bias it. WheelySpin publishes the same idea in its [randomness audit](https://wheelyspin.com/randomness-audit/).

## Ideas for your wheel

| Use | Try it online |
|---|---|
| Pick a student or a name | [Random name picker](https://wheelyspin.com/random-name-picker/) |
| Make a quick decision | [Yes or No wheel](https://wheelyspin.com/yes-or-no-wheel/) |
| Run a giveaway | [Giveaway wheel](https://wheelyspin.com/giveaway-wheel/) |
| Split people into teams | [Random team generator](https://wheelyspin.com/random-team-generator/) |
| Choose dinner | [What to eat wheel](https://wheelyspin.com/what-to-eat-wheel/) |
| Party games | [Truth or dare](https://wheelyspin.com/truth-or-dare/) |
| Random numbers | [Random number generator](https://wheelyspin.com/random-number-generator/) |
| Twitch or YouTube picks | [Twitch giveaway picker](https://wheelyspin.com/twitch-giveaway-picker/) |
| Stream overlay | [OBS wheel](https://wheelyspin.com/obs-wheel/) |
| Classroom warm-ups | [Brain break wheel](https://wheelyspin.com/brain-break-wheel/) |

Browse [all wheel templates](https://wheelyspin.com/templates/) or [embed a wheel](https://wheelyspin.com/embed-wheel/) on your own site.

## License

MIT. Made by [WheelySpin](https://wheelyspin.com/), the free spin the wheel.
