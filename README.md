# The GPS Has No Idea Where You Are

A make.fun entry: a single joke line spoken in the voice of a GPS unit
to a driver who is completely lost.

## What it does

`main.ts` writes exactly one line of text to `/output/entry.txt`:

> You have reached your destination: the middle of nowhere. Estimated time to anywhere is forty-five minutes.

The program is deterministic: no network, no randomness, no secrets,
and it reads no files outside this repository.

## Run

```sh
node main.ts
```
